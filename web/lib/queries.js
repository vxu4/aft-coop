export const ALL_INITIATIVES = `
  *[_type == "initiative" && defined(slug.current)] | order(initiativeName asc) {
    _id,
    "title": initiativeName,
    "slug": slug.current,
    place,
    estDate,
    "thumb": initiativeImgs[0]
  }`

export const INITIATIVE_BY_SLUG = `
  *[_type == "initiative" && slug.current == $slug][0] {
    _id,
    "title": initiativeName,
    "slug": slug.current,
    link,
    estDate,
    place,
    description,
    "team": team[]->{_id, name},
    subsectionType,
    subsectionName,
    subsectionContent,
    "images": initiativeImgs,
    "overlay": overlayImg
  }`

export const TEAM_MEMBERS = `
  *[_type == "team"][0].team[]->{
    _id,
    name,
    role,
    pronouns,
    joinDate,
    bio,
    portrait
  }`

export const HOMEPAGE = `
  *[_type == "homepage"][0]{
    _id,
    description,
    highlightedText,
    titleImg,
    "video": titleVid.asset->url,
    "videoType": titleVid.asset->mimeType
  }`

export const INITIATIVE_PAGE = `{
  "initiative": *[_type == "initiative" && slug.current == $slug][0]{
    _id,
    "title": initiativeName,
    "slug": slug.current,
    link,
    estDate,
    place,
    description,
    "team": team[]->{_id, name},
    subsectionType,
    subsectionName,
    subsectionContent,
    "images": initiativeImgs,
    "overlay": overlayImg,
    "seoTitle": coalesce(seo.title, initiativeName),
    "seoDescription": coalesce(seo.description, description),
    "seoImage": coalesce(seo.image, initiativeImgs[0])
  },
  "site": *[_type == "siteSettings"][0]{
    siteName,
    "defaultDescription": seo.description,
    "defaultImage": seo.image
  }
}`