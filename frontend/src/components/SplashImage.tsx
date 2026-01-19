
import React, { useMemo, useRef, useState } from 'react'

/**
 * SplashImage
 * - Tries multiple image providers in order.
 * - On error, falls back to next provider, then to a local placeholder.
 * - Prevents infinite onError loops.
 */
export default function SplashImage({
  keywords,
  width = 1024,
  height = 640,
  alt = 'splash'
}: {
  keywords: string
  width?: number
  height?: number
  alt?: string
}) {
  // Provider candidates (ordered):
  // 1) Picsum (seeded) - deterministic, rarely blocked
  // 2) Lorem Picsum (random) - with keyword-based seed for variety
  // 3) Unsplash Source - sometimes blocked/rate-limited by networks
  // 4) Local fallback asset
  const providers = useMemo(() => {
    const seed = encodeURIComponent(keywords.trim().replace(/\s+/g, '-').toLowerCase())
    return [
      `https://picsum.photos/seed/${seed}/${width}/${height}`,
      `https://picsum.photos/${width}/${height}?random=${seed}`,
      `https://source.unsplash.com/featured/${width}x${height}?${encodeURIComponent(keywords)}`,
      `/assets/fallback.jpg`,
    ]
  }, [keywords, width, height])

  const indexRef = useRef(0)
  const [src, setSrc] = useState(providers[0])

  function handleError() {
    if (indexRef.current < providers.length - 1) {
      indexRef.current += 1
      setSrc(providers[indexRef.current])
    }
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={handleError}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      loading="lazy"
      decoding="async"
    />
  )
}

