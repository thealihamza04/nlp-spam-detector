import React from 'react'
import { Icons } from './Icons'

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/40 backdrop-blur-md border-b border-zinc-800/40">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-end">
        <a
          href="https://github.com/thealihamza04/nlp-spam-detector"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 rounded-full text-zinc-300 hover:text-white transition-all duration-300 shadow-md shadow-black/10 hover:shadow-indigo-500/10 hover:-translate-y-0.5 group"
        >
          <Icons.Github className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
          <span>GitHub Repository</span>
          <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">|</span>
          <span className="text-indigo-400 font-bold group-hover:animate-pulse">Open Source</span>
        </a>
      </div>
    </nav>
  )
}
