
// Dynamic Unsplash "random" image by keywords.
// Note: Requires Internet to load these splash images at runtime.
export function getSplash(keywords: string) {
  const k = keywords.replace(/\s+/g, ',')
  // source.unsplash.com performs randomization per request
  return `https://source.unsplash.com/featured/1024x640?${encodeURIComponent(k)}`
}
