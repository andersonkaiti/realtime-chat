import { cn } from 'cn'
import { type CSSProperties, useState } from 'react'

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
