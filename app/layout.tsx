import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = localFont({ src: "./fonts/inter-variable.woff2", weight: "100 900", variable: "--font-inter" })
const jetbrainsMono = localFont({ src: "./fonts/jetbrains-mono-variable.woff2", weight: "100 800", variable: "--font-jetbrains-mono" })
const anton = localFont({ src: "./fonts/anton-regular.woff2", weight: "400", variable: "--font-anton" })

export const metadata: Metadata = {
  title: "Hassan. · software engineer",
  description: "I build software that ships, scales and works.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable} ${anton.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
