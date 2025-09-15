"use client"

import type React from "react"

import { Toaster } from "sonner"
import { AuthProvider } from "@/components/auth/auth-provider"

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "white",
            border: "1px solid #e2e8f0",
            color: "#1e293b",
          },
        }}
      />
    </AuthProvider>
  )
}
