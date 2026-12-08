const PROJECT_ID = 'oioui0zw'
const DATASET = 'production'

export function urlFor(source, opts = {}) {
    const ref =
        source?.asset?._ref ||
        source?._ref ||
        (typeof source === 'string' ? source : null)

    if (!ref) return ''

    // image-<assetId>-<width>x<height>-<format>
    const [, assetId, dimensions, format] = ref.split('-')
    if (!assetId || !dimensions || !format) return ''

    const url = new URL(
        `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${assetId}-${dimensions}.${format}`
    )

    const { width, height, fit, quality } = opts
    if (width) url.searchParams.set('w', width)
    if (height) url.searchParams.set('h', height)
    if (fit) url.searchParams.set('fit', fit)
    if (quality) url.searchParams.set('q', quality)
    url.searchParams.set('auto', 'format')

    return url.toString()
}