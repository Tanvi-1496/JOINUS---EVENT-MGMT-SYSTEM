import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ClientLayout } from "./ClientLayout"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "JoinUs - Campus Event Management Platform",
  description:
    "Discover, register, and manage campus events with ease. Connect with your college community through JoinUs.",
  keywords: ["events", "campus", "college", "university", "registration", "community"],
  authors: [{ name: "JoinUs Team" }],
  openGraph: {
    title: "JoinUs - Campus Event Management Platform",
    description: "Discover, register, and manage campus events with ease.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "JoinUs - Campus Event Management Platform",
    description: "Discover, register, and manage campus events with ease.",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
