import React from 'react'
import { Icons } from '@/components/Icons'

interface MessageInputProps {
  message: string
  setMessage: (val: string) => void
  onDetect: () => void
  loading: boolean
}

export function MessageInput({ message, setMessage, onDetect, loading }: MessageInputProps) {
  return (
    <section className="flex flex-col gap-4 bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl backdrop-blur-xl shadow-xl">
      
      {/* Wrapper Container with overflow-hidden and rounded edges to clip scrollbars perfectly inside the border bounds */}
      <div className="relative rounded-xl border border-zinc-800 bg-zinc-950/80 overflow-hidden focus-within:border-zinc-700 focus-within:ring-1 focus-within:ring-zinc-700 transition duration-200">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type or paste your message here..."
          className="w-full h-44 p-4 pr-16 outline-none bg-transparent border-0 ring-0 focus:ring-0 resize-none text-zinc-200 placeholder-zinc-500 text-sm md:text-base"
        />
        
        {message && (
          <button
            onClick={() => setMessage('')}
            className="absolute right-3 top-3 text-zinc-500 hover:text-white text-xs bg-zinc-800/80 hover:bg-zinc-700 p-1.5 rounded transition font-medium z-10"
            title="Clear input"
          >
            Clear
          </button>
        )}
      </div>

      <button
        onClick={onDetect}
        disabled={loading || !message.trim()}
        className="w-full bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-black py-3.5 rounded-xl font-bold transition duration-200 flex items-center justify-center gap-2 active:scale-[0.99]"
      >
        {loading ? (
          <>
            <Icons.Spinner />
            Analyzing Message...
          </>
        ) : (
          'Analyze Text'
        )}
      </button>
    </section>
  )
}
export default MessageInput
