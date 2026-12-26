import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from '@components/ui/input-group'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import type { KeyboardEvent, RefObject, SubmitEvent } from 'react'

interface IMessageFormProps {
  inputRef: RefObject<HTMLTextAreaElement | null>
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

export function MessageForm({ inputRef, onSubmit }: IMessageFormProps) {
  // Enter sends, Shift+Enter breaks the line.
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-3xl p-4 pt-0">
      <InputGroup className="bg-background/80 dark:bg-input/40 rounded-2xl shadow-sm backdrop-blur-sm">
        <InputGroupTextarea
          ref={inputRef}
          rows={1}
          placeholder="Escreva uma mensagem"
          aria-label="Mensagem"
          autoComplete="off"
          onKeyDown={handleKeyDown}
          className="max-h-40 min-h-12 px-4 pt-3.5 pb-1 text-[0.9375rem]"
        />

        <InputGroupAddon align="block-end" className="gap-2 px-3 pb-3">
          <InputGroupText className="text-xs">
            Todo mundo conectado vê
          </InputGroupText>

          <InputGroupButton
            type="submit"
            variant="default"
            size="icon-sm"
            aria-label="Enviar"
            className="t-press ml-auto rounded-full group-has-[textarea:placeholder-shown]/input-group:opacity-40 active:not-aria-[haspopup]:translate-y-0"
          >
            <HugeiconsIcon icon={ArrowUp02Icon} aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
