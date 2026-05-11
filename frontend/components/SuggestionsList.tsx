import React from 'react'
import { SUGGESTIONS } from '@/constants'
import { getSuggestionIcon, Icons } from '@/components/Icons'

interface SuggestionsListProps {
  onSelect: (text: string) => void
}

export function SuggestionsList({ onSelect }: SuggestionsListProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 px-1 flex items-center gap-1.5">
        <Icons.Sparkles />
        Quick Test Samples
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {SUGGESTIONS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.text)}
            className="flex flex-col text-left p-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-900/85 border border-zinc-800/80 hover:border-zinc-700/80 backdrop-blur-md transition-all duration-200 group relative overflow-hidden active:scale-[0.98] shadow-sm"
          >
            <div className="flex items-center justify-between w-full mb-1.5">
              <div className="flex items-center gap-2">
                {getSuggestionIcon(item.id)}
                <span className="font-bold text-xs text-zinc-300 group-hover:text-white transition">
                  {item.label}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed group-hover:text-zinc-200 transition">
              &ldquo;{item.text}&rdquo;
            </p>
          </button>
        ))}
      </div>
    </section>
  )
}
