import { useState, useEffect } from 'react'

export default function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const wideViewport = window.matchMedia(`(min-width: ${breakpoint}px)`)
    const check = () => setIsMobile(!wideViewport.matches)
    check()
    wideViewport.addEventListener('change', check)
    return () => wideViewport.removeEventListener('change', check)
  }, [breakpoint])

  return isMobile
}
