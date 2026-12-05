const BASE_URL = 'https://www.shaktitoolsandhardwarestore.com'
const API_URL = process.env.NEXT_PUBLIC_API_URL || `${BASE_URL}/api`

export const revalidate = 86400

export async function GET() {
  let categories = []
  try {
    const res = await fetch(`${API_URL}/categories`, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(10000) })
    if (res.ok) {
      const json = await res.json()
      categories = json.data ?? json ?? []
    }
  } catch {}

  const categoryLinks = categories
    .map((c) => `- [${c.name}](${BASE_URL}/category/${c.slug})`)
    .join('\n')

  const body = `# Shakti Tools & Hardware Store

> Shakti Tools & Hardware Store® is a Delhi tools store with over 50 years of experience,
> selling digital and analog multimeters, clamp meters, measuring instruments, power tools,
> hand tools and soldering products from trusted brands. Two locations in Old Lajpat Rai
> Market, Chandni Chowk, Delhi-110006. Ships across India.

## Shop
- [All products](${BASE_URL}/shop)
${categoryLinks}

## Company
- [About](${BASE_URL}/about-us)
- [Contact](${BASE_URL}/contact)

## Policies
- [Shipping](${BASE_URL}/shipping-policy)
- [Returns and refunds](${BASE_URL}/refund-policy)
- [Privacy](${BASE_URL}/privacy-policy)
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}