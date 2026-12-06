import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { noctanimaListen } from "@/data/content";

export const metadata: Metadata = {
  title: "Noctanima",
  description:
    "Noctanima albümünü Spotify, YouTube, Apple Music ve Deezer üzerinden dinleyin.",
};

export default function NoctanimaListenPage() {
  return (
    <PageShell>
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <Image
          src={noctanimaListen.cover}
          alt={noctanimaListen.coverAlt}
          width={800}
          height={800}
          priority
          quality={90}
          className="h-auto w-full max-w-xs rounded border border-border"
          sizes="320px"
        />
        <p className="mt-8 text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Albüm
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-fg">
          {noctanimaListen.title}
        </h1>
        <p className="mt-3 text-center text-base text-muted">
          {noctanimaListen.artists}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3">
          {noctanimaListen.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-border px-5 py-4 text-base text-fg transition-colors hover:border-accent/40 hover:bg-surface/40"
            >
              <span>{link.label}</span>
              <span className="text-sm text-accent">Dinle →</span>
            </a>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
