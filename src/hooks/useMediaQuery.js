import { useEffect, useState } from "react"

export const useMediaQuery = (query) => {
  const getMatches = () => window.matchMedia(query).matches
  const [matches, setMatches] = useState(() => (typeof window !== "undefined" ? getMatches() : false))

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    const handler = () => setMatches(mediaQuery.matches)
    handler()
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [query])

  return matches
}
