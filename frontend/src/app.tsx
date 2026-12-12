import { Chat } from '@components/chat'
import { ThemeToggle } from '@components/theme-toggle'

export function App() {
  return (
    <div className="grid h-screen place-items-center">
      <div className="w-full max-w-4xl p-4">
        <div className="fixed top-5 right-5">
          <ThemeToggle />
        </div>

        <Chat />
      </div>
    </div>
  )
}
