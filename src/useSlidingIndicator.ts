import { useLayoutEffect, useRef } from 'react'

export function useSlidingIndicator<T extends HTMLElement>(selection: string, selector = '[aria-pressed="true"]') {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const group = ref.current
    if (!group) return

    function measure() {
      if (!group || !group.offsetWidth) return
      const selected = group.querySelector(selector)
      if (!selected) return
      const bounds = selected.getBoundingClientRect()
      const groupBounds = group.getBoundingClientRect()
      const offset = bounds.left - groupBounds.left - group.clientLeft + group.scrollLeft
      const top = bounds.top - groupBounds.top - group.clientTop
      group.style.setProperty('--indicator-x', `${offset}px`)
      group.style.setProperty('--indicator-y', `${top}px`)
      group.style.setProperty('--indicator-width', `${bounds.width}px`)
      group.style.setProperty('--indicator-height', `${bounds.height}px`)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    for (const button of group.children) observer.observe(button)
    return () => observer.disconnect()
  }, [selection, selector])

  return ref
}
