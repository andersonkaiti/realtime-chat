import {
  BirdIcon,
  CatIcon,
  FishIcon,
  HorseIcon,
  OctopusIcon,
  OrigamiIcon,
  PandaIcon,
  RabbitIcon,
  RatIcon,
  ShrimpIcon,
  SmileIcon,
  SnailIcon,
  SquirrelIcon,
  TurtleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { cn } from 'cn'
import type { CSSProperties } from 'react'
import { getSenderColor, pickForSender } from '@/lib/sender'

const ICONS = [
  BirdIcon,
  CatIcon,
  FishIcon,
  HorseIcon,
  OctopusIcon,
  OrigamiIcon,
  PandaIcon,
  RabbitIcon,
  RatIcon,
  ShrimpIcon,
  SnailIcon,
  SquirrelIcon,
  TurtleIcon,
]

interface ISenderAvatarProps {
  connectionId: string
  own: boolean
  className?: string
}

export function SenderAvatar({
  connectionId,
  own,
  className,
}: ISenderAvatarProps) {
  const icon = own
    ? SmileIcon
    : ICONS[pickForSender(connectionId, ICONS.length)]

  return (
    <span
      aria-hidden
      style={{ '--sender': getSenderColor(connectionId, own) } as CSSProperties}
      className={cn(
        'text-sender flex size-8 shrink-0 items-center justify-center [&_svg]:size-5',
        className,
      )}
    >
      <HugeiconsIcon icon={icon} />
    </span>
  )
}
