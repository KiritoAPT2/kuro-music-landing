import {
  Palette,
  BadgeCheck,
  WifiOff,
  Mic2,
  Car,
  ShieldCheck,
} from 'lucide-react'
import { Reveal } from './reveal'

const FEATURES = [
  {
    icon: Palette,
    title: 'Material You',
    desc: 'Colores dinámicos que se adaptan a tu fondo de pantalla para una experiencia nativa de Android.',
  },
  {
    icon: BadgeCheck,
    title: 'Sin anuncios',
    desc: 'Escucha sin interrupciones. Nada de publicidad, banners ni pausas comerciales.',
  },
  {
    icon: WifiOff,
    title: 'Offline',
    desc: 'Descarga tu música y disfrútala donde quieras, incluso sin conexión a internet.',
  },
  {
    icon: Mic2,
    title: 'Letras en vivo',
    desc: 'Sigue cada canción con letras sincronizadas que avanzan al ritmo de la música.',
  },
  {
    icon: Car,
    title: 'Android Auto',
    desc: 'Controla tu música de forma segura desde la pantalla de tu coche.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacidad total',
    desc: 'Sin rastreadores ni recopilación de datos. Tu música es solo tuya.',
  },
]

export function Features() {
  return (
    <section id="caracteristicas" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Todo lo que necesitas en un reproductor
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Funciones potentes, diseño cuidado y respeto absoluto por tu
            privacidad.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 80}>
              <div className="glass group h-full rounded-2xl border border-border/60 p-6 transition-all hover:-translate-y-1 hover:border-primary/50">
                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-deep to-primary text-primary-foreground shadow-lg shadow-primary/25">
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
