import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@components/ui/input-group'
import { SendIcon } from 'lucide-react'
import type { RefObject, SubmitEvent } from 'react'

interface IMessageFormProps {
  inputRef: RefObject<HTMLInputElement | null>
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

export function MessageForm({ inputRef, onSubmit }: IMessageFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <InputGroup>
        <InputGroupInput
          ref={inputRef}
          placeholder="Digite uma mensagem..."
          aria-label="Mensagem"
        />

        <InputGroupAddon align="block-end">
          <InputGroupButton
            type="submit"
            variant="default"
            size="icon-sm"
            className="ml-auto"
          >
            <SendIcon />
            <span className="sr-only">Enviar</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
