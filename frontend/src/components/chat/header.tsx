import { ThemeToggle } from '@components/theme-toggle'
import { buttonVariants } from '@components/ui/button'
import { SquareArrowUpRightIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { cn } from 'cn'

interface IChatHeaderProps {
  isConnected: boolean
}

export function ChatHeader({ isConnected }: IChatHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <h1 className="text-sm font-medium md:hidden">Chat global</h1>

      <p
        role="status"
        className="text-muted-foreground ml-auto inline-flex h-7 items-center px-1 text-xs"
      >
        <StatusText isConnected={isConnected} />
      </p>

      <a
        href={window.location.href}
        target="_blank"
        rel="noopener"
        aria-label="Abrir outro chat em uma nova aba"
        title="Abrir outro chat em uma nova aba"
        className={buttonVariants({ variant: 'ghost', size: 'icon-sm' })}
      >
        <HugeiconsIcon icon={SquareArrowUpRightIcon} />
      </a>

      <ThemeToggle />
    </header>
  )
}

// While connecting, the dot pings and the label shimmers (transitions.dev
// "shimmer text"); once connected, the dot settles and the labels cross-fade
// in place. Both labels share one grid cell, so nothing moves or resizes.
function StatusText({ isConnected }: IChatHeaderProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="relative flex size-2">
        <span
          className={cn(
            'bg-muted-foreground absolute inset-0 rounded-full transition-opacity duration-(--duration-fast)',
            isConnected ? 'opacity-0' : 'motion-safe:animate-ping',
          )}
        />
        <span
          className={cn(
            'relative size-2 rounded-full transition-[background-color,scale] duration-(--duration-fast) ease-(--ease-bounce)',
            isConnected
              ? 'bg-foreground scale-100'
              : 'bg-muted-foreground scale-75',
          )}
        />
      </span>

      <span className="grid">
        <span
          data-text="Conectando"
          className={cn(
            't-shimmer col-start-1 row-start-1 transition-opacity duration-(--duration-fast)',
            isConnected && 'opacity-0',
          )}
        >
          Conectando
        </span>
        <span
          className={cn(
            'col-start-1 row-start-1 transition-opacity duration-(--duration-fast)',
            !isConnected && 'opacity-0',
          )}
        >
          Conectado
        </span>
      </span>
    </span>
  )
}
