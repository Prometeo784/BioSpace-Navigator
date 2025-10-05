/**
 * @fileOverview A React hook to detect if the user is on a mobile device.
 * This hook checks the window width against a predefined breakpoint.
 *
 * @module hooks/use-mobile
 *
 * @function useIsMobile
 * @description A custom hook that returns `true` if the screen width is less than the mobile breakpoint (768px).
 *
 * @returns {boolean} A boolean indicating if the current device is considered mobile.
 */
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
