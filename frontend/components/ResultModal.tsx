import React, { useState, useEffect } from 'react'
import { Icons } from '@/components/Icons'

interface ResultModalProps {
  isOpen: boolean
  onClose: () => void
  result: string
  message: string
  confidence: number | null
  spamProbability: number | null
  keywords: string[]
}

export function ResultModal({
  isOpen,
  onClose,
  result,
  message,
  confidence,
  spamProbability,
  keywords
}: ResultModalProps) {
  const isSpam = result === 'Spam'

  // High-fidelity counting-up number micro-animation state
  const [animatedConfidence, setAnimatedConfidence] = useState(0)

  useEffect(() => {
    if (isOpen && confidence !== null) {
      let startTime: number | null = null
      const duration = 1000 // 1000ms matches progress bar transition perfectly
      const startValue = 0
      const endValue = confidence

      let animationFrameId: number

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const elapsed = timestamp - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Ease out cubic timing matching standard Tailwind ease-out bezier curves
        const easeProgress = 1 - Math.pow(1 - progress, 3)

        const currentValue = startValue + easeProgress * (endValue - startValue)
        setAnimatedConfidence(currentValue)

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate)
        } else {
          setAnimatedConfidence(endValue)
        }
      }

      animationFrameId = requestAnimationFrame(animate)

      return () => {
        cancelAnimationFrame(animationFrameId)
      }
    } else {
      setAnimatedConfidence(0)
    }
  }, [isOpen, confidence])
  const isSafe = result === 'Not Spam'
  const isConnectionError = result === 'Connection Error'
  const isServerError = result === 'Server Error'
  const isError = isConnectionError || isServerError

  // Performance Golden Rule: Keep layout/paint properties static (background, blur, borders)
  // and animate ONLY composite-only hardware-accelerated properties (opacity, transform).

  // Static theme background + Only transition opacity
  const overlayClass = `fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out ${isSpam
    ? 'bg-red-950/20 backdrop-blur-[6px]'
    : isSafe
      ? 'bg-emerald-950/30 backdrop-blur-[6px]'
      : 'bg-amber-950/40 backdrop-blur-[6px]'
    } ${isOpen
      ? 'opacity-100 pointer-events-auto'
      : 'opacity-0 pointer-events-none'
    }`

  const containerClass = `rounded-2xl w-full max-w-md p-6 flex flex-col gap-5 relative transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isSpam
    ? 'bg-zinc-900 border border-red-500/20 shadow-2xl shadow-red-950/30'
    : isSafe
      ? 'bg-zinc-900 border border-emerald-500/20 shadow-2xl shadow-emerald-950/30'
      : 'bg-zinc-900 border border-amber-500/20 shadow-2xl shadow-amber-950/30'
    } ${isOpen
      ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
      : 'opacity-0 scale-[0.96] translate-y-4 pointer-events-none'
    }`

  const previewBoxClass = isSpam
    ? 'bg-red-950/10  border border-red-900/30 p-3.5 rounded-xl flex flex-col gap-1.5'
    : isSafe
      ? 'bg-emerald-950/10 border border-emerald-900/30 p-3.5 rounded-xl flex flex-col gap-1.5'
      : 'bg-amber-950/10 border border-amber-900/30 p-3.5 rounded-xl flex flex-col gap-1.5'

  return (
    <div className={overlayClass} onClick={onClose}>
      <div className={containerClass} onClick={(e) => e.stopPropagation()}>

        {/* Modal Icon and Title */}
        <div className="flex flex-col items-center text-center gap-3">
          {isSpam ? (
            <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-inner">
              <Icons.ShieldAlert />
            </div>
          ) : isSafe ? (
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-inner">
              <Icons.ShieldCheck />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-inner">
              <Icons.Warning />
            </div>
          )}

          <div className="flex flex-col gap-0.5">
            <span className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">
              {isError ? 'Analysis Failed' : 'Model Evaluation'}
            </span>
            <h3 className={`text-2xl font-black tracking-tight ${isSpam ? 'text-red-500' : isSafe ? 'text-emerald-400' : 'text-amber-400'
              }`}>
              {isSpam
                ? 'Spam Detected'
                : isSafe
                  ? 'Message is Safe'
                  : isConnectionError
                    ? 'Connection Failed'
                    : isServerError
                      ? 'Server Error'
                      : result}
            </h3>
          </div>
        </div>

        {/* Analyzed Message Preview */}
        <div className={previewBoxClass}>
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
            Analyzed Text:
          </span>
          <p className="text-xs text-zinc-300 italic line-clamp-2 leading-relaxed">
            &ldquo;{message}&rdquo;
          </p>
        </div>

        {/* ML STATS DASHBOARD SECTION (Only displayed on successful prediction) */}
        {!isError && confidence !== null && spamProbability !== null && (
          <div className="flex flex-col gap-4 bg-zinc-900/40 border border-zinc-800/80 p-4 rounded-xl">


            {/* Stat Row 2: Terminal-Style Confidence Progress Bar */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                Classification Certainty Meter
              </span>

              <div className="flex items-center gap-3 w-full font-mono">
                {/* Terminal Bar Container */}
                <div 
                  className="h-6 flex-1 bg-zinc-950 border border-zinc-800 rounded-sm relative overflow-hidden"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, #18181b 0px, #18181b 1px, transparent 1px, transparent 3px)'
                  }}
                >
                  {/* Empty dashed lines texture representing the unfilled path */}
                  <div 
                    className="absolute inset-0 opacity-40" 
                    style={{
                      backgroundImage: 'repeating-linear-gradient(0deg, #52525b 0px, #52525b 1px, transparent 1px, transparent 3px)'
                    }}
                  />
                  
                  {/* Solid Filled Progress Bar */}
                  <div
                    className={`h-full transition-all duration-[1000ms] ease-out relative z-10 ${
                      isSpam
                        ? 'bg-gradient-to-r from-red-600 to-red-400'
                        : 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                    }`}
                    style={{ 
                      width: isOpen ? `${confidence}%` : '0%',
                    }}
                  />
                </div>

                {/* Percentage Display (Monospace to prevent horizontal font-width layout jitter during count-up) */}
                <span className={`text-sm font-bold w-14 text-right font-mono ${isSpam ? 'text-red-400' : 'text-emerald-400'}`}>
                  {animatedConfidence.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Stat Row 3: Detected NLP Keywords */}
            <div className="flex flex-col gap-2 border-t border-zinc-800/60 pt-3">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                {isSpam ? '🎯 Spam Triggers Identified' : '🛡️ Safe Context Triggers'}
              </span>

              {keywords.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {keywords.map((word) => (
                    <span
                      key={word}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${isSpam
                        ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                        : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                        }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-[10px] text-zinc-600 italic">
                  No prominent keyword triggers detected (structural analysis).
                </span>
              )}
            </div>

          </div>
        )}

        {/* Diagnostic Callout for Errors */}
        {isError && (
          <div className="bg-amber-950/20 border border-amber-900/30 p-4 rounded-xl text-[11px] text-amber-400 leading-relaxed flex flex-col gap-1.5">
            <div className="font-bold uppercase tracking-wider text-[9px] text-amber-500">
              Troubleshooting Diagnostic:
            </div>
            {isConnectionError ? (
              <p>
                The spam classification API could not be reached. Please verify that your local Python backend is active and running on port <code className="bg-amber-950/80 px-1 py-0.5 rounded font-mono border border-amber-900/50">8000</code>.
              </p>
            ) : (
              <p>
                The API server encountered an internal error while evaluating your message. Please check your Python FastAPI console terminal for details and traceback logs.
              </p>
            )}
          </div>
        )}

        {/* Action button */}
        <div className="flex flex-col gap-2">
          <button
            onClick={onClose}
            className={`w-full py-3 rounded-xl font-bold text-sm transition duration-200 active:scale-[0.99] ${isSpam
              ? 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/10'
              : isSafe
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/10'
                : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
              }`}
          >
            Close Results
          </button>
        </div>
      </div>
    </div>
  )
}
export default ResultModal
