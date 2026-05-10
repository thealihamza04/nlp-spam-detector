import React from 'react'

export function Header() {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <div className="px-3 py-1 text-xs font-semibold bg-zinc-800/60 border border-zinc-700/50 rounded-full text-indigo-400 flex items-center gap-1.5 backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
        Machine Learning Classifier
      </div>
      <h1 className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
        Spam Detector
      </h1>
      <p className="text-zinc-400 text-sm md:text-base max-w-md">
        Enter any message below or select a sample to test our intelligence engine for potential spam.
      </p>
    </header>
  )
}
