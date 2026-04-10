"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

interface ConfettiPiece {
  id: number
  left: number
  delay: number
  duration: number
  color: string
}

export default function SuccessPage() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const colors = ["#8B5CF6", "#06B6D4", "#10B981", "#F59E0B", "#EF4444", "#EC4899"]
    const pieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
    setConfetti(pieces)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0D0D0F] flex flex-col items-center justify-center px-6">
      {/* Confetti animation */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute top-0 w-3 h-3 animate-confetti"
            style={{
              left: `${piece.left}%`,
              backgroundColor: piece.color,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}
      </div>

      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-violet-600/30 to-cyan-500/30 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-md">
        {/* Crown icon */}
        <div className="mb-6 text-7xl animate-bounce">
          <span role="img" aria-label="crown">&#x1F451;</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">
          Welcome to SubsTrack Premium!
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 mb-8 leading-relaxed">
          Your payment was successful. You now have full access to AI Coach, Auto-Cancel, and all premium features.
        </p>

        {/* Features unlocked */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 text-left">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Unlocked Features</p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-white">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">&#x2713;</span>
              AI Spending Coach
            </li>
            <li className="flex items-center gap-3 text-white">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">&#x2713;</span>
              One-Tap Auto-Cancel
            </li>
            <li className="flex items-center gap-3 text-white">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">&#x2713;</span>
              Economic Tips & Alerts
            </li>
            <li className="flex items-center gap-3 text-white">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">&#x2713;</span>
              Unlimited Subscription Tracking
            </li>
          </ul>
        </div>

        {/* CTA Button */}
        <Link
          href="/index.html"
          className="inline-flex items-center justify-center w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 transition-all shadow-lg shadow-violet-500/25"
        >
          Go to Dashboard
        </Link>
      </div>

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
      `}</style>
    </div>
  )
}
