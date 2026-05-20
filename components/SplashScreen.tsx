"use client"

import { useEffect, useRef } from "react"

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const timer = setTimeout(onDone, 3000)
    return () => clearTimeout(timer)
  }, [onDone])

  // particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const particles = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.6,
      dy: (Math.random() - 0.5) * 0.6,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.dx
        p.y += p.dy

        if (p.x < 0 || p.x > w) p.dx *= -1
        if (p.y < 0 || p.y > h) p.dy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(255,255,255,0.5)"
        ctx.fill()
      }

      requestAnimationFrame(animate)
    }

    animate()

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    })
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-center bg-cover scale-110"
        style={{
          backgroundImage: "url('/splash-bg.jpg')", // 👈 change this
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* PARTICLES */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* LOGO */}
      <div className="relative flex items-center justify-center animate-fadeIn">
        <svg viewBox="0 0 700 150" className="w-[85vw] max-w-3xl drop-shadow-2xl">
          <text
            x="50%"
            y="110"
            textAnchor="middle"
            fontFamily="'Great Vibes', cursive"
            fontSize="110"
            fill="none"
            stroke="white"
            strokeWidth="1"
            strokeDasharray="2000"
            strokeDashoffset="2000"
            className="animate-draw"
          >
            Band.Store
          </text>
        </svg>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

        .animate-draw {
          animation: draw 2.5s ease forwards;
        }

        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}