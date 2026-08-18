import { useRef, useState } from 'react'

const SWIPE_THRESHOLD_PX = 40

export function useSlider(slideCount: number) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const canPrev = index > 0
  const canNext = index < slideCount - 1

  function goPrev() {
    setIndex((i) => Math.max(0, i - 1))
  }

  function goNext() {
    setIndex((i) => Math.min(slideCount - 1, i + 1))
  }

  function goTo(i: number) {
    setIndex(Math.min(Math.max(i, 0), slideCount - 1))
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > SWIPE_THRESHOLD_PX) goPrev()
    else if (delta < -SWIPE_THRESHOLD_PX) goNext()
    touchStartX.current = null
  }

  return { index, canPrev, canNext, goPrev, goNext, goTo, handleTouchStart, handleTouchEnd }
}
