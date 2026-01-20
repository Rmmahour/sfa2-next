import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: 'Salesforce Automation',
  description: 'Close more deals with smart Salesforce Automation',
  generator: 'Ram',
  icons: {
    icon: [
      {
        url: '/sfa2/fevicon.webp',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/sfa2/fevicon.webp',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/sfa2/fevicon.webp',
        type: 'image/svg+xml',
      },
    ],
    apple: '/sfa2/fevicon.webp',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
