import { mkdir, readFile, writeFile, rm, readdir, copyFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const PROJECT_ID = 'oioui0zw'
const DATASET = 'production'
const API_VERSION = '2024-01-01'
const SITE_NAME = 'a.f.t. collective'
const SITE_URL = (process.env.SITE_URL || 'https://aft-web.vercel.app').replace(/\/$/, '')

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const OUT = path.join(SRC, 'dist')
const SKIP = new Set(['dist', 'scripts', 'node_modules', 'vercel.json', '.vercel', '.git'])

// ---------- sanity ----------

async function query(groq, params = {}) {
    // note: api, not apicdn, so a fresh publish is picked up immediately
    const url = new URL(
        `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}`
    )
    url.searchParams.set('query', groq)
    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(`$${key}`, JSON.stringify(value))
    }
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Sanity ${res.status}: ${await res.text()}`)
    return (await res.json()).result
}

function imageUrl(source, { width = 1200, height = 630 } = {}) {
    const ref = source?.asset?._ref || source?._ref
    if (!ref) return null
    const [, id, dims, format] = ref.split('-')
    if (!id || !dims || !format) return null
    return `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${id}-${dims}.${format}?w=${width}&h=${height}&fit=crop&auto=format`
}

// ---------- files ----------

async function copyTree(from, to, depth = 0) {
    await mkdir(to, { recursive: true })
    for (const entry of await readdir(from, { withFileTypes: true })) {
        if (depth === 0 && SKIP.has(entry.name)) continue
        const src = path.join(from, entry.name)
        const dest = path.join(to, entry.name)
        if (entry.isDirectory()) await copyTree(src, dest, depth + 1)
        else if (entry.isFile()) await copyFile(src, dest)
    }
}

// ---------- html ----------

const esc = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')

const truncate = (value, max = 155) => {
    const clean = String(value || '').replace(/\s+/g, ' ').trim()
    if (clean.length <= max) return clean
    const cut = clean.lastIndexOf(' ', max - 1)
    return clean.slice(0, cut > 0 ? cut : max - 1).trimEnd() + '…'
}

function metaTags({ title, description, image, route }) {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME
    const summary = truncate(description)
    const url = `${SITE_URL}${route}`

    return [
        `<title>${esc(fullTitle)}</title>`,
        summary && `<meta name="description" content="${esc(summary)}">`,
        `<link rel="canonical" href="${esc(url)}">`,
        `<meta property="og:site_name" content="${esc(SITE_NAME)}">`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:title" content="${esc(fullTitle)}">`,
        summary && `<meta property="og:description" content="${esc(summary)}">`,
        `<meta property="og:url" content="${esc(url)}">`,
        image && `<meta property="og:image" content="${esc(image)}">`,
        `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">`,
    ]
        .filter(Boolean)
        .join('\n    ')
}

async function render(templateRelPath, outRelPath, meta) {
    const template = await readFile(path.join(SRC, templateRelPath), 'utf8')

    if (!template.includes('<!--META-->')) {
        throw new Error(`${templateRelPath} is missing the <!--META--> placeholder`)
    }

    const html = template.replace('<!--META-->', metaTags(meta))
    const outPath = path.join(OUT, outRelPath)

    await mkdir(path.dirname(outPath), { recursive: true })
    await writeFile(outPath, html, 'utf8')
    console.log(`  ${outRelPath}`)
}

// ---------- data ----------

const DATA = `{
  "site": *[_type == "siteSettings"][0]{
    siteName,
    "description": seo.description,
    "image": seo.image
  },
  "home": *[_type == "homepage"][0]{
    "seoTitle": seo.title,
    "seoDescription": coalesce(seo.description, description),
    "seoImage": coalesce(seo.image, titleImg)
  },
  "team": *[_type == "team"][0]{
    "seoTitle": coalesce(seo.title, "Team"),
    "seoDescription": seo.description,
    "seoImage": seo.image
  },
  "contact": *[_id == "contact"][0]{
    "seoTitle": coalesce(seo.title, "Contact"),
    "seoDescription": coalesce(seo.description, intro),
    "seoImage": seo.image
  },
  "initiativesPage": *[_id == "initiativesPage"][0]{
    "seoTitle": coalesce(seo.title, "Initiatives"),
    "seoDescription": coalesce(seo.description, intro),
    "seoImage": seo.image
  },
  "initiatives": *[_type == "initiative" && defined(slug.current)]{
    "slug": slug.current,
    "seoTitle": coalesce(seo.title, initiativeName),
    "seoDescription": coalesce(seo.description, description),
    "seoImage": coalesce(seo.image, initiativeImgs[0])
  }
}`

// ---------- build ----------

async function build() {
    try {
        await access(path.join(SRC, 'index.html'))
    } catch {
        throw new Error(`No index.html found in ${SRC}. Is build.mjs inside web/scripts/?`)
    }

    console.log('Fetching content…')
    const data = await query(DATA)

    const fallbackDescription = data.site?.description || ''
    const fallbackImage = imageUrl(data.site?.image)

    const resolve = (doc, route) => ({
        title: doc?.seoTitle,
        description: doc?.seoDescription || fallbackDescription,
        image: imageUrl(doc?.seoImage) || fallbackImage,
        route,
    })

    console.log('Copying static files…')
    await rm(OUT, { recursive: true, force: true })
    await copyTree(SRC, OUT)

    console.log('Rendering pages…')
    await render('index.html', 'index.html', resolve(data.home, '/'))
    await render('team/index.html', 'team/index.html', resolve(data.team, '/team'))
    await render(
        'initiatives/index.html',
        'initiatives/index.html',
        resolve(data.initiativesPage, '/initiatives')
    )
    await render('contact/index.html', 'contact/index.html', resolve(data.contact, '/contact'))

    for (const initiative of data.initiatives || []) {
        await render(
            'initiatives/detail.html',
            `initiatives/${initiative.slug}/index.html`,
            resolve(initiative, `/initiatives/${initiative.slug}`)
        )
    }

    // the template itself should not ship
    await rm(path.join(OUT, 'initiatives/detail.html'), { force: true })

    // local preview config: real directories now, so no rewrites needed
    await writeFile(
        path.join(OUT, 'serve.json'),
        JSON.stringify({ cleanUrls: true, trailingSlash: false, directoryListing: false }, null, 2)
    )

    console.log(`\nDone. ${(data.initiatives || []).length} initiative pages built.`)
}

build().catch((error) => {
    console.error(error)
    process.exit(1)
})