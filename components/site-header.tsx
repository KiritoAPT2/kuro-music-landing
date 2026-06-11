'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { GithubIcon } from './github-icon'

const NAV = [
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Capturas', href: '#capturas' },
  { label: 'Descargar', href: '#descargar' },
  { label: 'GitHub', href: 'https://github.com/KiritoAPT2/KuroMusic' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="glass border-b border-border/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold">
            <span aria-hidden="true">🖤</span>
            <span className="bg-gradient-to-r from-purple-soft to-primary bg-clip-text text-transparent">
              KuroMusic
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  item.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="https://github.com/KiritoAPT2/KuroMusic/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-gradient-to-r from-purple-deep to-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 md:inline-flex"
          >
            Descargar APK
          </a>

          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-border/60 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    item.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/KiritoAPT2/KuroMusic/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-deep to-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <GithubIcon className="size-4" />
                Descargar APK
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
