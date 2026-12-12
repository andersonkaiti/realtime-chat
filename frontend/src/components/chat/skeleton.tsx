import { InputGroup, InputGroupAddon } from '@components/ui/input-group'
import { Skeleton } from '@components/ui/skeleton'
import { cn } from 'cn'

const bubbles = [
  { id: 1, own: false, size: 'h-10 w-56' },
  { id: 2, own: true, size: 'h-10 w-40' },
  { id: 3, own: false, size: 'h-16 w-80' },
  { id: 4, own: true, size: 'h-10 w-64' },
  { id: 5, own: false, size: 'h-10 w-36' },
  { id: 6, own: true, size: 'h-10 w-48' },
]

export function ChatSkeleton() {
  return (
    <>
      <div className="min-h-0 flex-1">
        <div className="flex h-96 flex-col gap-4 overflow-hidden p-4">
          {bubbles.map((bubble) => (
            <Skeleton
              key={bubble.id}
              className={cn(
                'max-w-[80%] shrink-0 rounded-xl',
                bubble.size,
                bubble.own ? 'self-end' : 'self-start',
              )}
            />
          ))}
        </div>
      </div>

      <InputGroup>
        <div className="flex h-9 w-full items-end px-2.5 pb-1">
          <Skeleton className="h-4 w-48" />
        </div>

        <InputGroupAddon align="block-end">
          <Skeleton className="ml-auto size-8" />
        </InputGroupAddon>
      </InputGroup>
    </>
  )
}
