// Non-www -> www pe 301 redirect hota hai, isliye sitemap mein www wala URL hi use karein
const BASE_URL = 'https://www.shaktitoolsandhardwarestore.com'
const API_URL = process.env.NEXT_PUBLIC_API_URL || `${BASE_URL}/api`

export const revalidate = 3600 // 1 ghanta

async function fetchJSON(path) {
  try {
    // 10 sec timeout: API slow/down ho to sitemap build ko atka ke fail na kare
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null // API down ho to build fail na ho
  }
}

// API ek page mein max 50 items deta hai — saare pages fetch karein
async function getAllPages(path, key) {
  const limit = 50
  const sep = path.includes('?') ? '&' : '?'
  const first = await fetchJSON(`${path}${sep}page=1&limit=${limit}`)
  if (!first) return []

  const items = [...(first[key] ?? [])]
  const totalPages = Number(first.totalPages) || 1

  if (totalPages > 1) {
    const rest = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) =>
        fetchJSON(`${path}${sep}page=${i + 2}&limit=${limit}`)
      )
    )
    rest.forEach((json) => items.push(...(json?.[key] ?? [])))
  }

  return items
}

// Categories nested hain (children) — sabko flat list mein laayein
function flattenCategories(categories = []) {
  return categories.flatMap((c) => [c, ...flattenCategories(c.children)])
}

function toDate(...values) {
  const value = values.find(Boolean)
  const date = value ? new Date(value) : new Date()
  return isNaN(date) ? new Date() : date
}

export default async function sitemap() {
  const now = new Date()

  const staticPages = [
    { path: '', changeFrequency: 'daily', priority: 1 },
    { path: '/products', changeFrequency: 'daily', priority: 0.9 },
    { path: '/product-categories', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/brands', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/blogs', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/about-us', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/why-STAH', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/shipping-policy', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/returns-exchange', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.2 },
  ].map(({ path, ...rest }) => ({ url: `${BASE_URL}${path}`, lastModified: now, ...rest }))

  const [allProducts, blogs, categoryRes, brandRes] = await Promise.all([
    getAllPages('/products', 'products'),
    getAllPages('/blogs', 'blogs'),
    fetchJSON('/category'),
    fetchJSON('/brands'),
  ])

  const categories = flattenCategories(categoryRes?.categories)
  const brands = brandRes?.brands ?? []

  // /products ki pagination stable nahi hai (same createdAt wale products pages ke beech
  // repeat/skip ho jaate hain), isliye brand aur category wise products bhi jod ke dedupe karein
  const groupedProducts = await Promise.all([
    ...brands.filter((b) => b?.slug).map((b) => getAllPages(`/brands/${b.slug}/products`, 'products')),
    ...categories.filter((c) => c?.slug).map((c) => getAllPages(`/category/${c.slug}/products`, 'products')),
  ])

  const products = [
    ...new Map(
      [...allProducts, ...groupedProducts.flat()]
        .filter((p) => p?.slug)
        .map((p) => [p.slug, p])
    ).values(),
  ]

  const productPages = products
    .filter((p) => !p.status || p.status === 'active')
    .map((p) => ({
      url: `${BASE_URL}/products/${p.slug}`,
      lastModified: toDate(p.updatedAt, p.createdAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

  const blogPages = blogs
    .filter((b) => b?.slug)
    .map((b) => ({
      url: `${BASE_URL}/blogs/${b.slug}`,
      lastModified: toDate(b.updatedAt, b.publishedAt, b.createdAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

  const categoryPages = categories
    .filter((c) => c?.slug)
    .map((c) => ({
      url: `${BASE_URL}/product-categories/${c.slug}`,
      lastModified: toDate(c.updatedAt, c.createdAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))

  const brandPages = brands
    .filter((b) => b?.slug)
    .map((b) => ({
      url: `${BASE_URL}/brands/${b.slug}`,
      lastModified: toDate(b.updatedAt, b.createdAt),
      changeFrequency: 'weekly',
      priority: 0.6,
    }))

  // Duplicate URLs hata dein
  const seen = new Set()
  return [...staticPages, ...productPages, ...categoryPages, ...brandPages, ...blogPages].filter(
    (entry) => !seen.has(entry.url) && seen.add(entry.url)
  )
}
