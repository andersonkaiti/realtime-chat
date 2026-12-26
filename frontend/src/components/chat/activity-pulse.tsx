import { Skeleton } from '@components/ui/skeleton'
import type { Message } from '@entities/message'
import { useNow } from '@hooks/use-now'
import { cn } from 'cn'
import { SkeletonReveal } from './skeleton'
import { SubtleNumber } from './subtle-number'

const BUCKET_MS = 10_000
const BUCKET_COUNT = 30

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

interface IActivityPulseProps {
  messages: Message[]
  isLoading: boolean
}

export function ActivityPulse({ messages, isLoading }: IActivityPulseProps) {
  const now = useNow(1_000)
  const lastBucket = Math.floor(now / BUCKET_MS)
  const firstBucket = lastBucket - BUCKET_COUNT + 1

  const buckets = Array.from({ length: BUCKET_COUNT }, (_, offset) => ({
    id: firstBucket + offset,
    count: 0,
  }))

  for (const message of messages) {
    const bucket = Math.floor(message.receivedAt / BUCKET_MS)

    if (bucket >= firstBucket && bucket <= lastBucket) {
      buckets[bucket - firstBucket].count++
    }
  }

  const total = buckets.reduce((sum, bucket) => sum + bucket.count, 0)
  const max = Math.max(1, ...buckets.map((bucket) => bucket.count))

  const peakIndex = buckets.findLastIndex(
    (bucket) => bucket.count === max && bucket.count > 0,
  )
  const isHot = (index: number) =>
    peakIndex >= 0 &&
    Math.abs(index - peakIndex) <= 1 &&
    buckets[index].count > 0

  return (
    <div>
      <h2
        id="activity-title"
        className="text-sidebar-foreground/70 flex h-6 items-center justify-between text-xs font-medium"
      >
        Últimos 5 minutos
        <SkeletonReveal
          isLoading={isLoading}
          className="min-w-4"
          skeleton={
            <div className="flex h-full items-center">
              <Skeleton className="skeleton-shimmer h-3 w-full animate-none rounded-sm" />
            </div>
          }
        >
          <SubtleNumber value={total} />
        </SkeletonReveal>
      </h2>

      <SkeletonReveal
        isLoading={isLoading}
        className="mt-2"
        skeleton={
          <div className="flex h-full items-center">
            <Skeleton className="skeleton-shimmer h-3 w-32 animate-none rounded-sm" />
          </div>
        }
      >
        <p
          className={cn(
            'inline-flex h-6 items-center gap-1.5 text-xs tabular-nums',
            peakIndex < 0 && 'invisible',
          )}
        >
          {peakIndex >= 0 && (
            <>
              <span>
                {timeFormatter.format(buckets[peakIndex].id * BUCKET_MS)}
              </span>
              <span className="text-sidebar-foreground/60">
                {max} {max === 1 ? 'mensagem' : 'mensagens'}
              </span>
            </>
          )}
        </p>
      </SkeletonReveal>

      <div aria-hidden className="relative mt-3 select-none">
        <div className="border-sidebar-foreground/10 relative flex h-24 items-end gap-0.75 border-b pb-1">
          {buckets.map((bucket, index) => (
            <span
              key={bucket.id}
              className={cn(
                'flex-1 rounded-full transition-[height] duration-(--duration-fast) ease-(--ease-smooth-out) motion-reduce:transition-none',
                bucket.count === 0 && 'bg-sidebar-foreground/10',
                bucket.count > 0 && !isHot(index) && 'bg-sidebar-foreground/30',
                isHot(index) && 'bg-sidebar-foreground',
              )}
              style={{
                height:
                  bucket.count === 0
                    ? '0.25rem'
                    : `${25 + (75 * bucket.count) / max}%`,
              }}
            />
          ))}
        </div>

        <div className="text-sidebar-foreground/50 mt-2 flex justify-between text-[0.6875rem]">
          <span>-5 min</span>
          <span>-2:30</span>
          <span>agora</span>
        </div>
      </div>
    </div>
  )
}
