import React from 'react'
import { Icons } from '@/components/Icons'

interface ResultModalProps {
  isOpen: boolean
  onClose: () => void
  result: string
  message: string
}

export function ResultModal({ isOpen, onClose, result, message }: ResultModalProps) {
  const isSpam = result === 'Spam'
  const isSafe = result === 'Not Spam'
  const isConnectionError = result === 'Connection Error'
  const isServerError = result === 'Server Error'
  const isError = isConnectionError || isServerError

  // Performance Golden Rule: Keep layout/paint properties static (background, blur, borders)
  // and animate ONLY composite-only hardware-accelerated properties (opacity, transform).
  
  // Static theme background + Only transition opacity
  const overlayClass = `fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out ${
    isSpam 
      ? 'bg-red-950/40 backdrop-blur-[4px]' 
      : isSafe 
        ? 'bg-emerald-950/30 backdrop-blur-[4px]' 
        : 'bg-amber-950/40 backdrop-blur-[4px]'
  } ${
    isOpen 
      ? 'opacity-100 pointer-events-auto' 
      : 'opacity-0 pointer-events-none'
  }`

  // Static border/shadow colors + Only transition transform and opacity with a premium cubic-bezier easing curve
  const containerClass = `rounded-2xl w-full max-w-md p-6 flex flex-col gap-6 relative transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${
    isSpam
      ? 'bg-zinc-950/98 border border-red-500/20 shadow-2xl shadow-red-950/30'
      : isSafe
        ? 'bg-zinc-950/98 border border-emerald-500/20 shadow-2xl shadow-emerald-950/30'
        : 'bg-zinc-950/98 border border-amber-500/20 shadow-2xl shadow-amber-950/30'
  } ${
    isOpen
      ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
      : 'opacity-0 scale-[0.96] translate-y-4 pointer-events-none'
  }`

  const previewBoxClass = isSpam
    ? 'bg-red-950/10 border border-red-900/30 p-4 rounded-xl flex flex-col gap-2'
    : isSafe
      ? 'bg-emerald-950/10 border border-emerald-900/30 p-4 rounded-xl flex flex-col gap-2'
      : 'bg-amber-950/10 border border-amber-900/30 p-4 rounded-xl flex flex-col gap-2'

  return (
    <div className={overlayClass} onClick={onClose}>
      <div className={containerClass} onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Icon and Title */}
        <div className="flex flex-col items-center text-center gap-4">
          {isSpam ? (
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
              <Icons.ShieldAlert />
            </div>
          ) : isSafe ? (
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
              <Icons.ShieldCheck />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
              <Icons.Warning />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <span className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">
              {isError ? 'Analysis Failed' : 'Analysis Complete'}
            </span>
            <h3 className={`text-3xl font-black ${
              isSpam ? 'text-red-500' : isSafe ? 'text-emerald-400' : 'text-amber-400'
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
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            Analyzed Text:
          </span>
          <p className="text-xs text-zinc-400 italic line-clamp-3 leading-relaxed">
            "{message}"
          </p>
        </div>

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
            className={`w-full py-3 rounded-xl font-bold text-sm transition ${
              isSpam 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : isSafe 
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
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
