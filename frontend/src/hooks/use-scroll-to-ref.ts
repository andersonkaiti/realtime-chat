import { useEffect, useRef } from 'react'

interface IUseScrollToRef<T> {
  watchTo: T
}

export function useScrollToRef<T>({ watchTo }: IUseScrollToRef<T>) {
  const scrollToRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!scrollToRef.current && watchTo) {
      return
    }

    const lastMessage = scrollToRef.current

    lastMessage?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [watchTo])

  return {
    scrollToRef,
  }
}
