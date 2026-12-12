import { MessageScrollerProvider } from '@components/ui/message-scroller'
import type { Message } from '@entities/message'
import { useScrollToRef } from '@hooks/use-scroll-to-ref'
import { useWebsocket } from '@hooks/use-websocket'
import { type SubmitEvent, useRef, useState } from 'react'
import { MessageForm } from './message-form'
import { MessageList } from './message-list'
import { ChatSkeleton } from './skeleton'

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([])

  const messageInputRef = useRef<HTMLInputElement>(null)

  const { websocket, isLoading, sendMessage } = useWebsocket({
    websocketUrl: import.meta.env.VITE_WEBSOCKET_URL,
    onMessage: (message: string) => {
      setMessages((prevMessages) => prevMessages.concat(JSON.parse(message)))
    },
  })

  const { scrollToRef } = useScrollToRef({
    watchTo: messages,
  })

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!websocket.current || !messageInputRef.current?.value) {
      return
    }

    sendMessage(messageInputRef.current?.value)

    messageInputRef.current.value = ''
  }

  if (isLoading) {
    return <ChatSkeleton />
  }

  return (
    <MessageScrollerProvider>
      <MessageList messages={messages} scrollToRef={scrollToRef} />

      <MessageForm inputRef={messageInputRef} onSubmit={handleSubmit} />
    </MessageScrollerProvider>
  )
}
