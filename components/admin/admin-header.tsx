'use client'

import Link from 'next/link'
import { LogOut } from 'lucide-react'

export function AdminHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-elix-green/95 backdrop-blur-md border-b border-elix-gold/30 shadow-lg">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-4 flex items-center justify-between">
        {/* Logo + Admin */}
        <Link href="/admin/perfumes" className="flex items-center gap-3 no-underline group">
          <div className="h-8 w-8 rounded-full bg-elix-gold/20 flex items-center justify-center text-elix-gold font-bold text-sm">
            E
          </div>
          <span className="text-elix-gold font-semibold tracking-wide">
            <span className="hidden sm:inline">Elix </span>Admin
          </span>
        </Link>

        {/* Logout Button */}
        <Link
          href="/login"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20 transition-colors text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Salir</span>
        </Link>
      </div>
    </header>
  )
}
