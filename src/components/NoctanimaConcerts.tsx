import Image from "next/image";
import Link from "next/link";
import { noctanimaConcerts } from "@/data/content";

export function NoctanimaConcerts() {
  return (
    <section className="border-t border-border px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Konser
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg md:text-5xl">
              Noctanima
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Miray Eslek ve İrem Ece Gülensoy, ilk albümleri Noctanima&apos;yı
              60 dakikalık anlatımlı bir konserde sahneye taşıyor.
            </p>
          </div>
          <Link
            href="/etkinlikler?tab=upcoming"
            className="hidden shrink-0 text-sm text-accent transition-opacity hover:opacity-70 sm:inline"
          >
            Yaklaşan etkinlikler →
          </Link>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-14">
          {noctanimaConcerts.map((concert) => (
            <article key={`${concert.month}-${concert.venue}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded border border-border bg-surface">
                <Image
                  src={concert.image}
                  alt={concert.imageAlt}
                  fill
                  quality={90}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 560px"
                />
              </div>
              <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                {concert.weekday} · {concert.time}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-fg">
                {concert.month} {concert.date}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {concert.venue}
              </p>
              <p className="mt-1 text-sm text-muted">{concert.role}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {concert.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent transition-colors hover:text-fg"
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/etkinlikler?tab=upcoming"
          className="mt-10 inline-block text-sm text-accent transition-opacity hover:opacity-70 sm:hidden"
        >
          Yaklaşan etkinlikler →
        </Link>
      </div>
    </section>
  );
}
