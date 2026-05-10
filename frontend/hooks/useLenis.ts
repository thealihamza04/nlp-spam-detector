import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Custom Hook to enable smooth scrolling using Lenis.
 * Automatically handles initialization, the requestAnimationFrame loop,
 * and cleanup on component unmount.
 */
export function useLenis() {
  useEffect(() => {
    // Guard against non-client execution environment
    if (typeof window === 'undefined') return

    // Initialize Lenis with smooth, premium configuration settings
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom exponential easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      infinite: false,
    })

    // Animation frame callback function
    let rafId: number
    const rafCallback = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(rafCallback)
    }

    // Start requestAnimationFrame loop
    rafId = requestAnimationFrame(rafCallback)

    // Log for verification
    console.log('Lenis smooth scrolling initiated successfully.')

    // Cleanup hook on component unmount
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      console.log('Lenis smooth scrolling instance destroyed.')
    }
  }, [])
}
export default useLenis
