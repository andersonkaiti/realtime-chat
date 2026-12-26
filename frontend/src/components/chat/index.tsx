import { AsciiWallpaper } from '@components/ascii-wallpaper'
import { MessageScrollerProvider } from '@components/ui/message-scroller'
import type { Message } from '@entities/message'
import { useScrollToRef } from '@hooks/use-scroll-to-ref'
import { useWebsocket } from '@hooks/use-websocket'
import { cn } from 'cn'
import { type SubmitEvent, useRef, useState } from 'react'
import { ChatHeader } from './header'
import { MessageForm } from './message-form'
import { MessageList } from './message-list'
import { ChatSidebar } from './sidebar'
import { ChatSkeleton } from './skeleton'

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([])

  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  const { websocket, isLoading, sendMessage } = useWebsocket({
    websocketUrl: import.meta.env.VITE_WEBSOCKET_URL,
    onMessage: (message: string) => {
      const receivedAt = Date.now()

      setMessages((prevMessages) =>
        prevMessages.concat({
          ...JSON.parse(message),
          id: crypto.randomUUID(),
          receivedAt,
        }),
      )
    },
  })

  const { scrollToRef } = useScrollToRef({
    watchTo: messages,
  })

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = messageInputRef.current?.value.trim()

    if (!websocket.current || !messageInputRef.current || !message) {
      return
    }

    sendMessage(message)

    messageInputRef.current.value = ''
  }

  return (
    <div className="bg-background relative h-dvh overflow-clip">
      <AsciiWallpaper className="absolute inset-0 hidden md:block" />

      <div className="relative flex h-full md:p-6 lg:px-12 lg:pt-[22vh] lg:pb-8">
        <div className="bg-sidebar/25 mx-auto flex h-full w-full max-w-6xl overflow-clip backdrop-blur-[3px] md:rounded-2xl">
          <ChatSidebar messages={messages} isLoading={isLoading} />

          <main className="bg-background/50 flex min-w-0 flex-1 flex-col overflow-clip backdrop-blur-[6px] md:my-2 md:mr-2 md:rounded-xl">
            <ChatHeader isConnected={!isLoading} />

            {/* transitions.dev "skeleton loader and reveal": both layers share the
            slot and cross-fade once the socket opens. */}
            <div
              className={cn(
                't-skel min-h-0 flex-1',
                !isLoading && 'is-revealed',
              )}
            >
              <div inert={!isLoading} className="t-skel-skeleton flex flex-col">
                <ChatSkeleton />
              </div>

              <div inert={isLoading} className="t-skel-content flex flex-col">
                <MessageScrollerProvider>
                  <MessageList messages={messages} scrollToRef={scrollToRef} />

                  <MessageForm
                    inputRef={messageInputRef}
                    onSubmit={handleSubmit}
                  />
                </MessageScrollerProvider>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
