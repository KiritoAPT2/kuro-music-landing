import { Download } from 'lucide-react'
import { Reveal } from './reveal'
import { GithubIcon } from './github-icon'

const RELEASE_URL = 'https://github.com/KiritoAPT2/KuroMusic/releases/latest'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-soft">
              <span className="size-1.5 rounded-full bg-purple-soft" />
              Open Source
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Música sin límites,{' '}
              <span className="bg-gradient-to-r from-purple-soft via-primary to-purple-deep bg-clip-text text-transparent">
                sin anuncios.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              KuroMusic es un reproductor de música open-source para Android.
              Diseño Material You, reproducción offline, letras en vivo y
              privacidad total. Tu biblioteca, a tu manera.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <a
                href={RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-deep to-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 sm:w-auto"
              >
                <Download className="size-5" />
                Descargar APK
              </a>
              <a
                href="https://github.com/KiritoAPT2/KuroMusic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto"
              >
                <GithubIcon className="size-5" />
                Ver en GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="flex justify-center">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 scale-110 rounded-[3rem] bg-primary/25 blur-3xl"
            />
            <img
              src="/hero-phone.png"
              alt="Mockup de la app KuroMusic mostrando el reproductor con carátula y controles"
              className="animate-float w-64 max-w-full drop-shadow-2xl sm:w-80"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
