import { cn } from 'cn'
import { type CSSProperties, useState } from 'react'

// transitions.dev "number subtle change": only the digits that changed
// cross-fade, rising when the value goes up and falling when it goes down.

interface ISubtleNumberProps {
  value: number
  className?: string
}

export function SubtleNumber({ value, className }: ISubtleNumberProps) {
  const [values, setValues] = useState({ current: value, previous: value })

  if (values.current !== value) {
    setValues({ current: value, previous: values.current })
  }

  const next = String(value)
  const prev = String(values.previous)
  const sameLength = prev.length === next.length

  return (
    // Remounting on each value replays the animation.
    <span
      key={value}
      className={cn('t-subtle-number is-animating', className)}
      style={
        {
          '--subtle-dir': value >= values.previous ? 1 : -1,
        } as CSSProperties
      }
    >
      {[...next].map((char, index) => {
        const position = next.length - index

        if (prev === next || (sameLength && prev[index] === char)) {
          return <span key={position}>{char}</span>
        }

        return (
          <span key={position} className="t-subtle-slot">
            {sameLength && (
              <span aria-hidden className="t-subtle-old">
                {prev[index]}
              </span>
            )}
            <span className="t-subtle-new">{char}</span>
          </span>
        )
      })}
    </span>
  )
}
