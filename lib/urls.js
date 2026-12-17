export const siteOrigin = 'https://pigeon-post-omega.vercel.app'

export function deliveryUrl(id, origin = siteOrigin) {
  const retiredDomain = origin === 'https://pigeonpost.fun' || origin === 'https://www.pigeonpost.fun'
  const base = retiredDomain ? siteOrigin : origin
  return `${base}/d/${encodeURIComponent(id)}`
}
