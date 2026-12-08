import { useEffect, useRef, useState } from 'react'

export default function FotoCercana({ src, ...props }) {
  const image = useRef(null)
  const [cerca, setCerca] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setCerca(true)
      observer.disconnect()
    }, { rootMargin: '320px' })
    observer.observe(image.current)
    return () => observer.disconnect()
  }, [])

  return <img {...props} ref={image} src={cerca ? src : undefined} decoding="async" fetchpriority="low" />
}
