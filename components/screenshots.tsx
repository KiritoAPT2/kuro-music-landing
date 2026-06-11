import { Reveal } from './reveal'

const SHOTS = [
  { src: '/screenshots/home.png', alt: 'Pantalla de inicio de KuroMusic con la biblioteca de música' },
  { src: '/screenshots/player.png', alt: 'Reproductor de KuroMusic mostrando la canción en curso' },
  { src: '/screenshots/settings.png', alt: 'Pantalla de ajustes de KuroMusic' },
]

export function Screenshots() {
  return (
    <section id="capturas" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Capturas de pantalla
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Una interfaz limpia y elegante, diseñada para disfrutarse.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {SHOTS.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 100} className="flex justify-center">
              <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-2 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20">
                <img
                  src={shot.src || '/placeholder.svg'}
                  alt={shot.alt}
                  className="w-full rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
