import type { CSSProperties } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { NavigationItem } from '../app/types'

const TRACK_DURATION = 400

export function useNavIndicator(navigations: NavigationItem[], controlledActiveId?: string) {
  const firstId = navigations?.[0]?.id ?? ''
  const currentId = controlledActiveId ?? firstId

  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    measured: false,
  })

  const [animated, setAnimated] = useState(false)
  const [liftedId, setLiftedId] = useState<string | null>(null)

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const indicatorRef = useRef<HTMLSpanElement | null>(null)

  useLayoutEffect(() => {
    const measure = () => {
      const link = linkRefs.current[currentId]
      if (!link) return
      setPosition({ left: link.offsetLeft, width: link.offsetWidth, measured: true })
    }

    measure()

    window.addEventListener('resize', measure)

    return () => {
      window.removeEventListener('resize', measure)
    }
  }, [currentId, navigations])

  useEffect(() => {
    if (!position.measured) return

    const frame = requestAnimationFrame(() => {
      setAnimated(true)
    })

    return () => cancelAnimationFrame(frame)
  }, [position.measured])

  useEffect(() => {
    if (!position.measured) return

    const start = performance.now()
    let frame = 0

    const tick = () => {
      const indicator = indicatorRef.current

      if (indicator) {
        const indicatorRect = indicator.getBoundingClientRect()
        const centerX = indicatorRect.left + indicatorRect.width / 2

        let nearestId: string | null = null
        let nearestDistance = Number.POSITIVE_INFINITY

        for (const [id, element] of Object.entries(linkRefs.current)) {
          if (!element) continue

          const rect = element.getBoundingClientRect()
          const distance = Math.abs(centerX - (rect.left + rect.width / 2))

          if (distance < nearestDistance) {
            nearestDistance = distance
            nearestId = id
          }
        }

        setLiftedId((previousId) => (previousId === nearestId ? previousId : nearestId))
      }

      if (performance.now() - start < TRACK_DURATION) {
        frame = requestAnimationFrame(tick)
      }
    }

    tick()

    return () => cancelAnimationFrame(frame)
  }, [position.left, position.width, position.measured])

  const indicatorStyle: CSSProperties = {
    width: position.width,
    transform: `translateX(${position.left}px)`,
  }

  return {
    activeId: currentId,

    indicatorProps: {
      ref: indicatorRef,
      'aria-hidden': true as const,
      'data-ready': position.measured || undefined,
      'data-instant': !animated || undefined,
      style: indicatorStyle,
    },

    getLinkProps: (id: string) => ({
      ref: (element: HTMLAnchorElement | null) => {
        linkRefs.current[id] = element
      },
      'data-active': currentId === id || undefined,
      'data-lifted': liftedId === id || undefined,
    }),
  }
}
