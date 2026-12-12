import { useEffect, useRef, useState } from 'react'

interface IUseWebsocketParams {
  websocketUrl: string
  onMessage: (message: string) => void
}

export function useWebsocket({ websocketUrl, onMessage }: IUseWebsocketParams) {
  const websocket = useRef<WebSocket>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const ws = new WebSocket(websocketUrl)

    websocket.current = ws

    function handleNewMessage(event: MessageEvent<string>) {
      onMessage(event.data)
    }

    function handleOpen() {
      setIsLoading(false)
    }

    ws.addEventListener('message', handleNewMessage)
    ws.addEventListener('open', handleOpen)

    return () => {
      ws.removeEventListener('message', handleNewMessage)
      ws.removeEventListener('open', handleOpen)
      ws.close()
      websocket.current = null
    }
  }, [websocketUrl, onMessage])

  function sendMessage(message: string) {
    websocket.current?.send(
      JSON.stringify({
        action: 'sendMessage',
        message,
      }),
    )
  }

  return {
    websocket,
    isLoading,
    sendMessage,
  }
}
