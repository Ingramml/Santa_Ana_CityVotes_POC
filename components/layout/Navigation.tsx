'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Villain Council', href: '/council' },
  { name: 'Votes', href: '/votes' },
  { name: 'Meetings', href: '/meetings' },
  { name: 'Analytics', href: '/analytics' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <span className="text-2xl">🏛️</span>
              <div>
                <h1 className="text-xl font-bold">Santa Ana Votes</h1>
                <span className="text-xs text-blue-200">Cartoon Villain Council POC</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex space-x-6">
              {navigation.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href === '/dashboard' && pathname === '/')

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-800 text-white'
                        : 'text-blue-200 hover:text-white hover:bg-blue-800'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Villain Council Badge */}
          <div className="hidden md:block">
            <span className="bg-purple-600 px-3 py-1 rounded-full text-xs font-medium">
              🦹‍♀️ 7 Villains Active
            </span>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-200 hover:text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-blue-800">
              {navigation.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href === '/dashboard' && pathname === '/')

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-800 text-white'
                        : 'text-blue-200 hover:text-white hover:bg-blue-800'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <div className="px-3 py-2">
                <span className="bg-purple-600 px-3 py-1 rounded-full text-xs font-medium">
                  🦹‍♀️ 7 Villains Active
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}