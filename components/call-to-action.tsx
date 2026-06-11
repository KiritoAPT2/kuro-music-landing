import { Download, Send, Mail } from 'lucide-react'
import { Reveal } from './reveal'
import { GithubIcon } from './github-icon'

const RELEASE_URL = 'https://github.com/KiritoAPT2/KuroMusic/releases/latest'

const LINKS = [
  { icon: Send, label: 'Telegram', href: 'https://t.me/KiritoAPT2' },
  {
    icon: GithubIcon,
    label: 'GitHub',
    href: 'https://github.com/KiritoAPT2/KuroMusic',
  },
  { icon: Mail, label: 'Email', href: 'mailto:kuromusicoficial@gmail.com' },
]

export function CallToAction() {
  return (
    <section id="descargar" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl border border-primary/30 px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl"
            />
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Empieza a escuchar hoy
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
              Descarga KuroMusic gratis, sin registros ni anuncios. Open source
              y para siempre.
            </p>

            <a
              href={RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-deep to-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/30 transition-transform hover:scale-105"
            >
              <Download className="size-5" />
              Descargar APK
            </a>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    link.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
                >
                  <link.icon className="size-4 text-purple-soft" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
