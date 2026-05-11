import React from 'react'
import { Icons } from './Icons'

export function Footer() {
  return (
    <footer className="w-full max-w-2xl mx-auto px-6 mt-auto py-8 border-t border-zinc-800/60 z-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-zinc-500">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-center md:justify-start gap-1.5">
            <span>Released under the</span>
            <a
              href="https://github.com/thealihamza04/nlp-spam-detector/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white font-medium underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-colors"
            >
              MIT License
            </a>
          </div>
          <p>© {new Date().getFullYear()} NLP Spam Detector. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/thealihamza04"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
          >
            <span>Author:</span>
            <span className="font-semibold text-zinc-300 group-hover:text-indigo-400 transition-colors">Ali Hamza</span>
          </a>

          <span className="text-zinc-800" aria-hidden="true">|</span>

          <a
            href="https://github.com/thealihamza04/nlp-spam-detector"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group"
          >
            <Icons.Github className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:rotate-12 transition-all duration-300" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
