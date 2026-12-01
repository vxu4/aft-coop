const PROJECT_ID = 'your-project-id'
const DATASET = 'production'

export async function sanityFetch(query, params = {}) {
  const url = new URL(
    `https://${PROJECT_ID}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}`
  )
  url.searchParams.set('query', query)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(`$${key}`, JSON.stringify(value))
  }
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Sanity ${res.status}`)
  const { result } = await res.json()
  return result
}