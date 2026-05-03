import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "QueryLens — Explain Why Your Database Queries Are Slow",
  description: "Analyze SQL execution plans, visualize bottlenecks, and get specific optimization recommendations instantly."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="473393d9-9b8e-4d6e-80dc-1932c78a53b8"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
