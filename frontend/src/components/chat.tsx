import { Bubble, BubbleContent } from '@components/ui/bubble'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@components/ui/input-group'
import { Message, MessageContent } from '@components/ui/message'
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@components/ui/message-scroller'
import { SendIcon } from 'lucide-react'

const messages = [
  { id: '1', own: false, text: 'Olá! Como posso ajudar?' },
  { id: '2', own: true, text: 'Oi! Só testando o chat.' },
]

export function Chat() {
  return (
    <MessageScrollerProvider>
      <div className="flex h-full w-full flex-col gap-4 p-4">
        <div className="min-h-0 flex-1">
          <MessageScroller>
            <MessageScrollerViewport className="h-96 overflow-y-auto">
              <MessageScrollerContent className="gap-4">
                {messages.map((message) => (
                  <MessageScrollerItem key={message.id} messageId={message.id}>
                    <Message align={message.own ? 'end' : 'start'}>
                      <MessageContent>
                        <Bubble
                          align={message.own ? 'end' : 'start'}
                          variant={message.own ? 'default' : 'muted'}
                        >
                          <BubbleContent>{message.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
        </div>

        <InputGroup>
          <InputGroupTextarea
            placeholder="Digite uma mensagem..."
            aria-label="Mensagem"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              type="button"
              variant="default"
              size="icon-sm"
              className="ml-auto"
            >
              <SendIcon />
              <span className="sr-only">Enviar</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </MessageScrollerProvider>
  )
}
