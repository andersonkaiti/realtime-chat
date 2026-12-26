import { Bubble, BubbleContent } from '@components/ui/bubble'
import { Message, MessageContent, MessageHeader } from '@components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from '@components/ui/message-scroller'
import type { Message as MessageEntity } from '@entities/message'
import { WavingHand01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { cn } from 'cn'
import {
  type ReactNode,
  type RefObject,
  type TransitionEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { getSenderName } from '@/lib/sender'
import { SenderAvatar } from './sender-avatar'

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
})

interface IMessageListProps {
  messages: MessageEntity[]
  scrollToRef: RefObject<HTMLDivElement | null>
}

export function MessageList({ messages, scrollToRef }: IMessageListProps) {
  return (
    <div className="min-h-0 flex-1">
      <MessageScroller>
        <MessageScrollerViewport>
          <MessageScrollerContent className="mx-auto w-full max-w-3xl gap-0 p-4">
            {messages.length === 0 && <EmptyState />}

            {messages.map((message, index) => {
              const previous = messages[index - 1]
              const startsRun =
                !previous || previous.connectionId !== message.connectionId

              return (
                <MessageScrollerItem key={message.id} messageId={message.id}>
                  <MessageRow
                    own={message.own}
                    className={startsRun && index > 0 ? 'pt-4' : 'pt-1'}
                  >
                    <ChatMessage message={message} startsRun={startsRun} />
                  </MessageRow>
                </MessageScrollerItem>
              )
            })}

            <div ref={scrollToRef} />
          </MessageScrollerContent>
        </MessageScrollerViewport>

        <MessageScrollerButton
          variant="outline"
          size="sm"
          className="h-7 rounded-full px-3 text-xs"
        >
          Ir para o fim
        </MessageScrollerButton>
      </MessageScroller>
    </div>
  )
}

// transitions.dev "list row enter" + "toast open": the row opens its slot on
// grid-template-rows (so the list grows instead of jumping) while the
// message rises in from below, growing out of its sender's corner.
function MessageRow({
  own,
  className,
  children,
}: {
  own: boolean
  className?: string
  children: ReactNode
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  // Force a reflow so the closed state is computed before it opens; the
  // change then transitions instead of snapping.
  useLayoutEffect(() => {
    void rowRef.current?.offsetHeight
    setIsOpen(true)
  }, [])

  // The list scrolled to the end while this row was still folded; once it
  // has opened, make sure all of it is in view.
  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'grid-template-rows'
    ) {
      event.currentTarget.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      })
    }
  }

  return (
    <div
      ref={rowRef}
      className="t-row"
      data-state={isOpen ? 'open' : 'closed'}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="t-row-clip">
        <div className={className}>
          <div
            className={cn(
              't-toast',
              own ? 'origin-bottom-right' : 'origin-bottom-left',
              isOpen && 'is-open',
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatMessage({
  message,
  startsRun,
}: {
  message: MessageEntity
  startsRun: boolean
}) {
  const align = message.own ? 'end' : 'start'

  return (
    <Message align={align}>
      {!message.own && (
        <span className="w-8 shrink-0 pt-5">
          {startsRun && (
            <SenderAvatar connectionId={message.connectionId} own={false} />
          )}
        </span>
      )}

      <MessageContent className="gap-1">
        {startsRun && (
          <MessageHeader
            title={`Conexão ${message.connectionId}`}
            className="gap-2 px-1"
          >
            <span className="text-foreground">
              {getSenderName(message.connectionId, message.own)}
            </span>
            <time
              dateTime={new Date(message.receivedAt).toISOString()}
              className="font-normal tabular-nums"
            >
              {timeFormatter.format(message.receivedAt)}
            </time>
          </MessageHeader>
        )}

        <Bubble align={align} variant={message.own ? 'default' : 'muted'}>
          <BubbleContent>{message.message}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

function EmptyState() {
  return (
    <div className="m-auto flex max-w-sm flex-col items-center gap-2 text-center">
      <span className="text-muted-foreground mb-2 flex">
        <HugeiconsIcon icon={WavingHand01Icon} aria-hidden className="size-8" />
      </span>
      <p className="text-lg font-medium tracking-tight">
        Nenhuma mensagem ainda
      </p>
      <p className="text-muted-foreground text-sm/relaxed">
        Tudo o que você enviar aparece para todo mundo que estiver conectado.
      </p>
    </div>
  )
}
