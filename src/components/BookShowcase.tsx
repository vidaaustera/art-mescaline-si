import { useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { CopyBundle } from '../i18n';

const AMAZON_BOOK_URL = 'https://a.co/d/0aDeF1v3';
const AMAZON_COVER_URL =
  'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71ubPKmezWL._SL1500_.jpg';
const FALLBACK_COVER_URL =
  'https://raw.githubusercontent.com/vidaaustera/web-imagenes/aad188d6829c0d1a627001d2a9c998e8ea677506/portada-amazon-m01.jpg';

interface BookShowcaseProps {
  copy: CopyBundle['book'];
}

export function BookShowcase({ copy }: BookShowcaseProps) {
  const [imgSrc, setImgSrc] = useState<string>(AMAZON_COVER_URL);
  const [coverFailed, setCoverFailed] = useState(false);

  const handleImageError = () => {
    if (imgSrc === AMAZON_COVER_URL) {
      setImgSrc(FALLBACK_COVER_URL);
    } else {
      setCoverFailed(true);
    }
  };

  return (
    <section
      id="book"
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-16 lg:py-24 border-t border-white/[0.08]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Book Cover Visual */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
          <div className="w-full max-w-[360px] rounded-xl bg-[#0b0b0d] border border-white/[0.09] p-4 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#070709] border border-amber-500/20">
              {!coverFailed ? (
                <img
                  src={imgSrc}
                  alt="Neural Resonance book cover — Algorithmic Generative Art monograph"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-6 bg-gradient-to-b from-[#141210] via-[#09090b] to-[#050505]">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-amber-400">
                    Vida Austera Studio
                  </span>
                  <div className="space-y-2">
                    <p className="font-serif text-3xl text-white leading-tight">
                      Neural Resonance
                    </p>
                    <p className="text-xs text-zinc-400">
                      Algorithmic Art &amp; Sleep Architecture
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">mescaline.si</span>
                </div>
              )}
            </div>
          </div>
          <p className="mt-3 text-xs font-serif italic text-zinc-500 max-w-[360px]">
            {copy.caption}
          </p>
        </div>

        {/* Book Narrative & Editions */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.26em] font-semibold text-amber-400">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-white leading-[1.12] text-balance">
            {copy.title}
          </h2>
          <p className="mt-2.5 text-sm text-zinc-400">{copy.subtitle}</p>

          <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-zinc-300 max-w-2xl">
            {copy.description}
          </p>

          {/* Accession-style specification list */}
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-y border-white/[0.08] py-5">
            {copy.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  {spec.label}
                </dt>
                <dd className="text-sm font-medium text-zinc-200">
                  {spec.value === 'Vida Austera Studio' ? (
                    <a
                      href="https://vastudio.si"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:text-amber-300 hover:underline underline-offset-4 transition-colors"
                    >
                      {spec.value}
                    </a>
                  ) : (
                    spec.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {/* Direct Amazon Kindle & Paperback Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={AMAZON_BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{copy.ctaKindle}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>

            <a
              href={AMAZON_BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#111114] hover:bg-[#19191e] text-zinc-100 border border-white/15 hover:border-amber-500/45 font-semibold text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
            >
              <span>{copy.ctaPaperback}</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
