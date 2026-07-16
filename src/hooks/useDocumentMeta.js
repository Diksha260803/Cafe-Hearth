import { useEffect } from "react"
import { cafeInfo } from "../data/cafeInfo"

export const useDocumentMeta = ({ title, description, path = "/" }) => {
  useEffect(() => {
    document.title = title

    const ensureMeta = (selector, attrs) => {
      let tag = document.head.querySelector(selector)
      if (!tag) {
        tag = document.createElement("meta")
        Object.entries(attrs).forEach(([key, value]) => tag.setAttribute(key, value))
        document.head.appendChild(tag)
      }
      return tag
    }

    ensureMeta('meta[name="description"]', { name: "description" }).setAttribute("content", description)
    ensureMeta('meta[property="og:title"]', { property: "og:title" }).setAttribute("content", title)
    ensureMeta('meta[property="og:description"]', { property: "og:description" }).setAttribute("content", description)
    ensureMeta('meta[property="og:url"]', { property: "og:url" }).setAttribute("content", `${cafeInfo.canonicalUrl}${path}`)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      document.head.appendChild(canonical)
    }
    canonical.setAttribute("href", `${cafeInfo.canonicalUrl}${path}`)
  }, [description, path, title])
}
