import { Skeleton } from '@components/ui/skeleton'
import { cn } from 'cn'
import type { ReactNode } from 'react'

const bubbles = [
  { id: 1, own: false, size: 'h-9 w-52' },
  { id: 2, own: true, size: 'h-9 w-40' },
  { id: 3, own: false, size: 'h-14 w-72' },
  { id: 4, own: true, size: 'h-9 w-56' },
]

export function ChatSkeleton() {
  return (
    <>
      <div
        aria-hidden
        className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col justify-end gap-4 overflow-hidden p-4"
      >
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className={cn('flex gap-2', bubble.own && 'justify-end')}
          >
            {!bubble.own && (
              <span className="flex size-8 shrink-0 items-center justify-center">
                <Skeleton className="skeleton-shimmer size-5 animate-none rounded-full" />
              </span>
            )}
            <Skeleton
              className={cn(
                'skeleton-shimmer max-w-[80%] animate-none rounded-xl',
                bubble.size,
              )}
            />
          </div>
        ))}
      </div>

      <div aria-hidden className="mx-auto w-full max-w-3xl p-4 pt-0">
        <Skeleton className="skeleton-shimmer h-[6.25rem] animate-none rounded-2xl" />
      </div>
    </>
  )
}

// transitions.dev "skeleton loader and reveal" for a block whose height comes
// from its content: the content layer stays in flow (the recipe makes both
// layers absolute) and the skeleton sits on top of it until the socket opens.
export function SkeletonReveal({
  isLoading,
  skeleton,
  children,
  className,
}: {
  isLoading: boolean
  skeleton: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        't-skel overflow-hidden',
        !isLoading && 'is-revealed',
        className,
      )}
    >
      <div aria-hidden inert={!isLoading} className="t-skel-skeleton">
        {skeleton}
      </div>
      <div
        inert={isLoading}
        className="t-skel-content flex min-h-0 flex-1 flex-col"
        style={{ position: 'relative' }}
      >
        {children}
      </div>
    </div>
  )
}

export function ActivitySkeleton() {
  return (
    <div>
      <div className="text-sidebar-foreground/70 flex h-6 items-center justify-between text-xs font-medium">
        Últimos 5 minutos
        <Skeleton className="skeleton-shimmer h-3 w-4 animate-none rounded-sm" />
      </div>

      <div className="mt-2 inline-flex h-6 items-center">
        <Skeleton className="skeleton-shimmer h-3 w-32 animate-none rounded-sm" />
      </div>

      <div className="mt-3">
        <Skeleton className="skeleton-shimmer h-24 w-full animate-none rounded-lg" />

        <div className="text-sidebar-foreground/50 mt-2 flex justify-between text-[0.6875rem]">
          <span>-5 min</span>
          <span>-2:30</span>
          <span>agora</span>
        </div>
      </div>
    </div>
  )
}

const PARTICIPANT_WIDTHS = ['w-24', 'w-20', 'w-28']

export function ParticipantsSkeleton() {
  return (
    <div>
      <div className="text-sidebar-foreground/70 flex h-6 items-center justify-between text-xs font-medium">
        Quem falou
        <Skeleton className="skeleton-shimmer h-3 w-4 animate-none rounded-sm" />
      </div>

      <div className="mt-2 flex flex-col gap-0.5">
        {PARTICIPANT_WIDTHS.map((width) => (
          <div key={width} className="flex h-8 items-center gap-2.5">
            <span className="flex size-6 shrink-0 items-center justify-center">
              <Skeleton className="skeleton-shimmer size-4 animate-none rounded-full" />
            </span>
            <Skeleton
              className={cn(
                'skeleton-shimmer h-3 animate-none rounded-sm',
                width,
              )}
            />
            <Skeleton className="skeleton-shimmer ml-auto h-3 w-3 animate-none rounded-sm" />
          </div>
        ))}
      </div>
    </div>
  )
}
