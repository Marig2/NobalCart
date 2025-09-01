import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "NobleCert - Global Partner in Compliance, Quality & Sustainability Audits",
  description:
    "NobleCert delivers tailored 2nd & 3rd party on-site audits, integrated management system (IMS) assessments, and sustainability compliance services across industries.",
  keywords:
    "2nd and 3rd party audit services, ISO 9001 14001 45001 audits, food safety compliance audits, SMETA ethical audit provider, SA8000 certification audit, sustainability audit services",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
