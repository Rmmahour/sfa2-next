"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

interface LogoCarouselProps {
  logos: string[]
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string
  title: string
  desc?: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700">{eyebrow}</div>
      ) : null}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{title}</h2>
      {desc ? <p className="mt-3 text-sm leading-6 font-semibold md:text-base">{desc}</p> : null}
    </div>
  )
}

export function LogoCarousel({ logos }: LogoCarouselProps) {
  const [isHovering, setIsHovering] = useState(false)
  const [animationDuration, setAnimationDuration] = useState(20)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      const width = containerRef.current.scrollWidth / 2
      setAnimationDuration(width / 100)
    }
  }, [logos])

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <SectionTitle
          title="Trusted by teams across India"
          desc="500+ Companies Using Our Platform"
        />
        {/* <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Trusted by teams across India
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-800">50+ Companies Using Our Platform</div>
        </div> */}

        {/* Carousel container */}
        <div ref={containerRef}
          className="mt-5 overflow-hidden"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}  >
          <div
            className="flex gap-3"
            style={{
              animationName: "scroll",
              animationDuration: `${animationDuration}s`,
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              animationPlayState: isHovering ? "paused" : "running",
            }}

          >
            {/* First set */}
            {logos.map((logo, idx) => (
              <div
                key={`logo-1-${idx}`}
                className="flex-shrink-0 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center p-4 relative"
              >
                <img
                  src={logo}
                  alt={`Company logo ${idx + 1}`}
                  width={150}
                  height={80}
                  className="object-contain hover:scale-110 duration-300"
                />
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {logos.map((logo, idx) => (
              <div
                key={`logo-2-${idx}`}
                className="h-14 flex-shrink-0 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center px-6 relative"
              >
                <img
                  src={logo}
                  alt={`Company logo ${idx + 1}`}
                  width={150}
                  height={80}
                  className="object-contain hover:scale-110 duratio-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 6px));
          }
        }
      `}</style>
    </section>
  )
}