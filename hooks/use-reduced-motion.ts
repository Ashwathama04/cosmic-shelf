"use client"

import { useEffect, useState } from "react"

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches)
    }

    mq.addEventListener?.("change", handleChange)

    return () => {
      mq.removeEventListener?.("change", handleChange)
    }
  }, [])

  return reducedMotion
}