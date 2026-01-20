"use client"

import type React from "react"


import { useState } from "react"
import FormComponent from "./form"

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

const email = "hello@basiq360.com"
const phone = "+91 9876543210"
const phoneDigits = "919876543210"

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await fetch("/api/lead", {
        method: "POST",
        body: new FormData(e.currentTarget),
      })
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content */}
        <div className="p-6 sm:p-8">
          <div className="text-lg font-bold text-slate-900">Book your free demo</div>
          <p className="mt-1 text-sm text-slate-600">Get a walkthrough tailored to your sales process in 20 mins.</p>

          <FormComponent />

          
        </div>
      </div>
    </div>
  )
}
