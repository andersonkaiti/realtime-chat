// Each connection is anonymous: its connectionId is the only identity it has.
// Derive a stable chart colour, a short handle and an icon from it so
// people can tell senders apart.

const CHART_COLORS = 5

function hash(value: string) {
  let result = 0

  for (const char of value) {
    result = (result * 31 + char.charCodeAt(0)) | 0
  }

  return Math.abs(result)
}

export function getSenderColor(connectionId: string, own: boolean) {
  return own
    ? 'var(--primary)'
    : `var(--chart-${(hash(connectionId) % CHART_COLORS) + 1})`
}

// Picks one of `count` options (an icon, say) for a connection, stably.
export function pickForSender(connectionId: string, count: number) {
  return hash(connectionId) % count
}

export function getSenderHandle(connectionId: string) {
  return connectionId.replace(/[^a-z0-9]/gi, '').slice(0, 4)
}

export function getSenderName(connectionId: string, own: boolean) {
  return own ? 'Você' : getSenderHandle(connectionId)
}
