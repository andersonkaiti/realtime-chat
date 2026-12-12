import { Bubble, BubbleContent } from '@components/ui/bubble'
import { Message, MessageContent } from '@components/ui/message'
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from '@components/ui/message-scroller'
import type { Message as MessageEntity } from '@entities/message'
import type { RefObject } from 'react'

interface IMessageListProps {
  messages: MessageEntity[]
  scrollToRef: RefObject<HTMLDivElement | null>
}

export function MessageList({ messages, scrollToRef }: IMessageListProps) {
  return (
    <div className="min-h-0 flex-1">
      <MessageScroller>
        <MessageScrollerViewport className="h-96 overflow-y-auto">
          <MessageScrollerContent className="gap-4 p-4">
            {messages.map((message) => (
              <MessageScrollerItem
                key={message.connectionId}
                messageId={message.connectionId}
              >
                <Message align={message.own ? 'end' : 'start'}>
                  <MessageContent>
                    <Bubble
                      align={message.own ? 'end' : 'start'}
                      variant={message.own ? 'default' : 'muted'}
                    >
                      <BubbleContent>{message.message}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}

            <div ref={scrollToRef} />
          </MessageScrollerContent>
        </MessageScrollerViewport>
      </MessageScroller>
    </div>
  )
}
