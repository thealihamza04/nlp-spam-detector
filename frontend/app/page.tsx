'use client'

import { useState } from 'react'
import { API_URL } from '@/constants'
import { Header } from '@/components/Header'
import { MessageInput } from '@/components/MessageInput'
import { SuggestionsList } from '@/components/SuggestionsList'
import { ResultModal } from '@/components/ResultModal'
import { useLenis } from '@/hooks/useLenis'

export default function Home() {
  useLenis() // Initialize smooth scrolling on page load

  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // High-fidelity NLP statistical analytical state
  const [confidence, setConfidence] = useState<number | null>(null)
  const [spamProbability, setSpamProbability] = useState<number | null>(null)
  const [keywords, setKeywords] = useState<string[]>([])

  const detectSpam = async () => {
    if (!message.trim()) return

    setLoading(true)

    // Deliberate 500ms delay to make the premium spinner micro-animation satisfying to watch
    await new Promise((resolve) => setTimeout(resolve, 500))

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
      })

      if (!response.ok) {
        setResult('Server Error')
        setConfidence(null)
        setSpamProbability(null)
        setKeywords([])
        return
      }

      const data = await response.json()
      setResult(data.prediction || 'Unknown')
      setConfidence(data.confidence ?? null)
      setSpamProbability(data.spam_probability ?? null)
      setKeywords(data.keywords ?? [])
    } catch (error) {
      console.error('Prediction request failed:', error)
      setResult('Connection Error')
      setConfidence(null)
      setSpamProbability(null)
      setKeywords([])
    } finally {
      setLoading(false)
      setIsModalOpen(true)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-neutral-900 to-zinc-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden ">
      {/* Decorative background gradients */}
      <div
        className=" absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="py-20 pb-0  w-full max-w-2xl flex flex-col gap-8 relative z-10">
        <Header />

        <MessageInput
          message={message}
          setMessage={setMessage}
          onDetect={detectSpam}
          loading={loading}
        />

        <SuggestionsList
          onSelect={setMessage}
        />
      </div>

      <ResultModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        result={result}
        message={message}
        confidence={confidence}
        spamProbability={spamProbability}
        keywords={keywords}
      />
    </main>
  )
}
