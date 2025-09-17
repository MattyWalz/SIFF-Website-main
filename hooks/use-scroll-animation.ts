"use client"

import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
  animationType?: 'fadeIn' | 'slideUp' | 'scale' | 'bounce' | 'float'
  delay?: number
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = false, // Changed default to false for retriggering
    animationType = 'fadeIn',
    delay = 0
  } = options

  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
            if (triggerOnce) {
              setHasAnimated(true)
            }
          }, delay)
        } else if (!triggerOnce) {
          // Reset animation when element goes out of view
          setIsVisible(false)
          setHasAnimated(false)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, delay])

  // Reset animation state when component mounts (page navigation)
  useEffect(() => {
    setIsVisible(false)
    setHasAnimated(false)
  }, [])

  const getAnimationClasses = () => {
    if (!isVisible && !hasAnimated) {
      switch (animationType) {
        case 'fadeIn':
          return 'opacity-0'
        case 'slideUp':
          return 'opacity-0 translate-y-8'
        case 'scale':
          return 'opacity-0 scale-95'
        case 'bounce':
          return 'opacity-0 scale-75'
        case 'float':
          return 'opacity-0 translate-y-4'
        default:
          return 'opacity-0'
      }
    }

    switch (animationType) {
      case 'fadeIn':
        return 'opacity-100'
      case 'slideUp':
        return 'opacity-100 translate-y-0'
      case 'scale':
        return 'opacity-100 scale-100'
      case 'bounce':
        return 'opacity-100 scale-100'
      case 'float':
        return 'opacity-100 translate-y-0'
      default:
        return 'opacity-100'
    }
  }

  const getTransitionClasses = () => {
    switch (animationType) {
      case 'bounce':
        return 'transition-all duration-700 ease-out'
      case 'float':
        return 'transition-all duration-1000 ease-out'
      default:
        return 'transition-all duration-500 ease-out'
    }
  }

  return {
    ref,
    isVisible,
    animationClasses: `${getAnimationClasses()} ${getTransitionClasses()}`,
  }
}
