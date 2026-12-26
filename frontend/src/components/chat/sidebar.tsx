import type { Message } from '@entities/message'
import { cn } from 'cn'
import { getSenderName } from '@/lib/sender'
import { ActivityPulse } from './activity-pulse'
import { SenderAvatar } from './sender-avatar'
import {
  ActivitySkeleton,
  ParticipantsSkeleton,
  SkeletonReveal,
} from './skeleton'
import { SubtleNumber } from './subtle-number'

interface IChatSidebarProps {
  messages: Message[]
  isLoading: boolean
}

export function ChatSidebar({ messages, isLoading }: IChatSidebarProps) {
  const participants = new Map<
    string,
    { connectionId: string; own: boolean; count: number }
  >()

  for (const message of messages) {
    const participant = participants.get(message.connectionId)

    if (participant) {
      participant.count++
    } else {
      participants.set(message.connectionId, {
        connectionId: message.connectionId,
        own: message.own,
        count: 1,
      })
    }
  }

  return (
    <aside className="text-sidebar-foreground hidden min-h-0 w-64 shrink-0 flex-col gap-2 p-2 md:flex">
      <div className="flex items-center gap-2.5 px-2 pt-2">
        <div>
          <p className="text-sm font-medium">Chat global</p>
          <p className="text-sidebar-foreground/70 text-xs">Tempo real</p>
        </div>
      </div>

      <section
        aria-labelledby="activity-title"
        className="surface rounded-xl p-3"
      >
        <SkeletonReveal isLoading={isLoading} skeleton={<ActivitySkeleton />}>
          <ActivityPulse messages={messages} />
        </SkeletonReveal>
      </section>

      <section
        aria-labelledby="participants-title"
        className="surface flex min-h-0 flex-col rounded-xl p-3"
      >
        <SkeletonReveal
          isLoading={isLoading}
          skeleton={<ParticipantsSkeleton />}
          className={cn('flex min-h-0 flex-col', isLoading && 'h-[8.25rem]')}
        >
          <h2
            id="participants-title"
            className="text-sidebar-foreground/70 flex h-6 items-center justify-between text-xs font-medium"
          >
            Quem falou
            <SubtleNumber value={participants.size} />
          </h2>

          {participants.size > 0 && (
            <ul className="-mx-1 mt-2 flex min-h-0 flex-col gap-0.5 overflow-y-auto">
              {[...participants.values()].map((participant) => (
                <li
                  key={participant.connectionId}
                  title={`Conexão ${participant.connectionId}`}
                  className="hover:bg-sidebar-foreground/5 flex h-8 shrink-0 items-center gap-2.5 rounded-md px-1 text-sm"
                >
                  <SenderAvatar
                    connectionId={participant.connectionId}
                    own={participant.own}
                    className="size-6 [&_svg]:size-4"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {getSenderName(participant.connectionId, participant.own)}
                  </span>
                  <SubtleNumber
                    value={participant.count}
                    className="text-sidebar-foreground/60 text-xs"
                  />
                </li>
              ))}
            </ul>
          )}
        </SkeletonReveal>
      </section>
    </aside>
  )
}
