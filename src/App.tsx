import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Pause, Play, RefreshCw } from 'lucide-react';
import {
  formatArtifactHash,
  PALETTES,
  renderArtwork,
  type ArtFormId,
  type PaletteId,
} from './art/engine';
import { BookShowcase } from './components/BookShowcase';
import { FormGalleryStrip } from './components/FormGalleryStrip';
import { COPY, type Lang } from './i18n';

const FORM_IDS: ArtFormId[] = [
  'book-waves',
  'cranial-profile',
  'dream-architecture',
  'synaptic-botanical',
  'lucid-horizon',
];

const PALETTE_IDS: PaletteId[] = [
  'amber-obsidian',
  'botanical-emerald',
  'nocturne-gold',
  'monolith-ivory',
];

const PALETTE_SWATCHES: Record<PaletteId, string> = {
  'amber-obsidian': '#f59e0b',
  'botanical-emerald': '#34d399',
  'nocturne-gold': '#c4b5fd',
  'monolith-ivory': '#e7e5e4',
};

function createRandomSeed(): number {
  return Math.floor(Math.random() * 999999999);
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es')) {
      return 'es';
    }
    return 'en';
  });

  const [seed, setSeed] = useState<number>(() => createRandomSeed());
  const [form, setForm] = useState<ArtFormId>('book-waves');
  const [palette, setPalette] = useState<PaletteId>('amber-obsidian');
  const [amplitudeScale, setAmplitudeScale] = useState<number>(1);
  const [densityScale, setDensityScale] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  const [downloadingType, setDownloadingType] = useState<'web' | 'print' | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  const t = COPY[lang];
  const currentHash = formatArtifactHash(seed);

  const showToast = useCallback((message: string, duration = 3200) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, duration);
  }, []);

  const handleGenerate = useCallback(() => {
    setSeed(createRandomSeed());
  }, []);

  // Update document title dynamically with current artifact hash
  useEffect(() => {
    document.title = `Artifact #0x${currentHash} | Neural Resonance`;
  }, [currentHash]);

  // Real-time animated canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTimestamp = performance.now();
    let mounted = true;

    const renderFrame = (now: number) => {
      if (!mounted) return;
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isPlaying) {
        phaseRef.current += dt * 0.72;
      }

      renderArtwork(ctx, canvas.width, {
        seed,
        form,
        palette,
        timePhase: phaseRef.current,
        amplitudeScale,
        densityScale,
      });

      if (isPlaying) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    // Ensure fonts are loaded before crisp signature draw
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!mounted) return;
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      });
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      mounted = false;
      window.cancelAnimationFrame(rafId);
    };
  }, [seed, form, palette, isPlaying, amplitudeScale, densityScale]);

  // Keyboard shortcuts: G for new seed, Space for play/pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleGenerate();
      } else if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGenerate]);

  const handleCopyHash = async () => {
    const label = `Artifact #0x${currentHash}`;
    try {
      await navigator.clipboard.writeText(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = label;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    showToast(`${label} ${t.controls.copied}`, 2400);
    window.setTimeout(() => setCopied(false), 1800);
  };

  // Export at full 2400x2400px 300 DPI using an offscreen canvas at the exact active phase
  const handleDownload = async (type: 'web' | 'print') => {
    setDownloadingType(type);
    try {
      await document.fonts?.ready;
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 2400;
      exportCanvas.height = 2400;
      const exportCtx = exportCanvas.getContext('2d');
      if (!exportCtx) throw new Error('Canvas context unavailable');

      renderArtwork(exportCtx, 2400, {
        seed,
        form,
        palette,
        timePhase: phaseRef.current,
        amplitudeScale,
        densityScale,
      });

      const isWeb = type === 'web';
      const mime = isWeb ? 'image/jpeg' : 'image/png';
      const quality = isWeb ? 0.92 : undefined;
      const ext = isWeb ? 'jpg' : 'png';
      const fileName = `mescaline-si-${form}-${currentHash.toLowerCase()}.${ext}`;

      if (
        typeof navigator !== 'undefined' &&
        'canShare' in navigator &&
        /mobi|android|iphone|ipad|ipod/i.test(navigator.userAgent)
      ) {
        try {
          const blob = await new Promise<Blob | null>((resolve) =>
            exportCanvas.toBlob(resolve, mime, quality)
          );
          if (blob) {
            const file = new File([blob], fileName, { type: mime });
            if (navigator.canShare({ files: [file] })) {
              await navigator.share({
                files: [file],
                title: 'Neural Resonance Artifact',
                text: `Artifact #0x${currentHash} · mescaline.si`,
              });
              setDownloadingType(null);
              return;
            }
          }
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            setDownloadingType(null);
            return;
          }
        }
      }

      const dataUrl = exportCanvas.toDataURL(mime, quality);
      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      window.setTimeout(() => document.body.removeChild(link), 120);

      showToast(t.controls.downloaded, 3000);
    } catch {
      showToast(t.controls.downloadError, 3000);
    } finally {
      setDownloadingType(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#ededed]">
      {/* Strict 3-Zone Top Bar (non-sticky on mobile to preserve viewport for canvas + controls) */}
      <header className="w-full border-b border-white/[0.08] bg-[#050505]/90 backdrop-blur-md md:sticky md:top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#studio"
            className="font-serif text-lg sm:text-xl font-medium tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
          >
            Neural Resonance
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
            <a
              href="#studio"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.studio}
            </a>
            <a
              href="#forms"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.forms}
            </a>
            <a
              href="#book"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.book}
            </a>
            <a
              href="#architecture"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.architecture}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <a
              href="#book"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      {/* Main Split-Screen Studio Hero */}
      <main id="studio" className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
            {/* Dominant Visual Anchor: Live Generative Canvas (viewport-fitted on desktop & compact on mobile) */}
            <div className="lg:col-span-7 lg:sticky lg:top-20 flex flex-col items-center">
              <div className="relative w-full max-w-[min(86vw,390px)] sm:max-w-[min(80vw,480px)] lg:max-w-[min(100%,calc(100vh-11.5rem))] aspect-square rounded-xl p-1.5 sm:p-2.5 bg-[#0b0b0e] border border-amber-500/20 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9),0_0_40px_rgba(245,158,11,0.05)]">
                <canvas
                  ref={canvasRef}
                  width={960}
                  height={960}
                  role="img"
                  aria-label="Live generative neural resonance artwork"
                  className="block w-full h-full object-contain rounded-lg bg-[#050505]"
                />

                {/* On-canvas Play/Pause toggle (HTML overlay: never included in 2400px exports) */}
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? t.controls.pause : t.controls.play}
                  title={isPlaying ? t.controls.pause : t.controls.play}
                  className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-[#09090c]/85 hover:bg-[#14141a]/95 border border-white/15 hover:border-amber-500/50 text-[11px] font-medium text-zinc-100 backdrop-blur-md shadow-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      <span className="hidden sm:inline">{t.controls.pause}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      <span className="hidden sm:inline">{t.controls.play}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full max-w-[min(86vw,390px)] sm:max-w-[min(80vw,480px)] lg:max-w-[min(100%,calc(100vh-11.5rem))] mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
                <span className="tracking-wider uppercase truncate">{t.hero.printSpec}</span>
                <button
                  type="button"
                  onClick={handleCopyHash}
                  className="inline-flex items-center gap-2 px-2.5 py-1 min-h-[32px] rounded-md bg-[#0d0d10] border border-white/10 hover:border-amber-500/40 text-zinc-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                  title={t.controls.copy}
                >
                  <span className="font-mono tabular-nums text-amber-400 font-semibold">
                    #0x{currentHash}
                  </span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Right Studio Controls & Editorial Intro (on mobile: controls sit right below canvas, intro text follows cleanly below) */}
            <div className="lg:col-span-5 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto lg:pr-1 flex flex-col">
              {/* Editorial Intro: placed after controls on mobile so controls stay adjacent to the canvas, first on desktop */}
              <div className="order-2 lg:order-1 mt-6 pt-6 border-t border-white/[0.08] lg:mt-0 lg:pt-0 lg:border-t-0">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.28em] font-semibold text-amber-400">
                    <a
                      href="https://vastudio.si"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      VA Studio
                    </a>{' '}
                    {lang === 'es' ? 'Presenta' : 'Presents'}
                  </p>

                  {/* Language Switcher inside studio workspace */}
                  <div
                    className="inline-flex items-center p-1 rounded-lg bg-[#0d0d10] border border-white/10"
                    role="group"
                    aria-label="Language"
                  >
                    <button
                      type="button"
                      onClick={() => setLang('es')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        lang === 'es'
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      ES
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        lang === 'en'
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight text-white leading-[1.08] text-balance">
                  {t.hero.title}
                </h1>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                  {t.hero.lede}
                </p>

                <p className="mt-3 text-xs italic text-zinc-500 leading-relaxed">
                  {t.hero.ephemeral}
                </p>
              </div>

              {/* Interactive Controls Block: immediately below canvas on mobile, below intro on desktop */}
              <div className="order-1 lg:order-2 lg:mt-5 lg:pt-5 lg:border-t lg:border-white/[0.08] space-y-4">
                {/* Algorithmic Form Selector */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-400">
                      {t.controls.formLabel}
                    </span>
                    <span className="text-xs text-zinc-500">{t.forms[form].cycle}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                    {FORM_IDS.map((formId) => {
                      const active = form === formId;
                      return (
                        <button
                          key={formId}
                          type="button"
                          onClick={() => setForm(formId)}
                          className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-left border transition-colors cursor-pointer truncate focus-visible:outline-2 focus-visible:outline-amber-400 ${
                            active
                              ? 'bg-amber-500/12 border-amber-500/50 text-amber-300'
                              : 'bg-[#0b0b0e] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {t.forms[formId].short}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Chromatic Field Selector */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <span className="block text-xs uppercase tracking-[0.18em] font-medium text-zinc-400 mb-2">
                    {t.controls.paletteLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PALETTE_IDS.map((pid) => {
                      const active = palette === pid;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => setPalette(pid)}
                          className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium border flex items-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                            active
                              ? 'bg-white/[0.06] border-amber-500/45 text-white'
                              : 'bg-[#0b0b0e] border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: PALETTE_SWATCHES[pid] }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{t.palettes[pid]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Amplitude & Density Sliders */}
                <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">{t.controls.amplitudeLabel}</span>
                      <span className="font-mono tabular-nums text-zinc-300">
                        {Math.round(amplitudeScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1.6}
                      step={0.05}
                      value={amplitudeScale}
                      onChange={(e) => setAmplitudeScale(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">{t.controls.densityLabel}</span>
                      <span className="font-mono tabular-nums text-zinc-300">
                        {Math.round(densityScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.6}
                      max={1.4}
                      step={0.05}
                      value={densityScale}
                      onChange={(e) => setDensityScale(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </label>
                </div>

                {/* Studio Action Controls */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.controls.generate}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={downloadingType !== null}
                      onClick={() => handleDownload('web')}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-[#0d0d10] hover:bg-[#16161b] text-zinc-200 border border-white/12 hover:border-white/25 font-medium text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      <span>
                        {downloadingType === 'web' ? '…' : t.controls.downloadWeb}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={downloadingType !== null}
                      onClick={() => handleDownload('print')}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-[#0d0d10] hover:bg-[#16161b] text-zinc-200 border border-white/12 hover:border-white/25 font-medium text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>
                        {downloadingType === 'print' ? '…' : t.controls.downloadPrint}
                      </span>
                    </button>
                  </div>

                  <p className="pt-0.5 text-[11px] text-zinc-500 text-center">
                    {t.controls.shortcutHint}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Algorithmic Forms Exhibition Strip */}
        <FormGalleryStrip
          activeForm={form}
          onSelectForm={setForm}
          formsCopy={t.forms}
          sectionLabel={t.controls.formLabel}
        />

        {/* Book Showcase Section (Kindle & Paperback) */}
        <BookShowcase copy={t.book} />

        {/* Mathematical & Mind Architecture Section */}
        <section
          id="architecture"
          className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-16 lg:py-20 border-t border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.26em] font-semibold text-amber-400">
              {t.architecture.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-white text-balance">
              {t.architecture.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
              {t.architecture.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.architecture.items.map((item) => (
              <article
                key={item.index}
                className="pt-5 border-t border-white/10 space-y-2.5"
              >
                <span className="text-xs font-mono tabular-nums text-amber-400">
                  {item.index}
                </span>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="w-full border-t border-white/[0.08] py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>{t.footer.ecosystem.replace('mescaline.si', '')}</span>
            <a
              href="https://mescaline.si"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
            >
              mescaline.si
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://vastudio.si"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-amber-300 font-medium transition-colors"
            >
              VA Studio
            </a>
            <span aria-hidden="true">·</span>
            <span>{t.footer.tagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="./sitemap.xml"
              className="hover:text-zinc-300 transition-colors whitespace-nowrap"
            >
              {t.footer.sitemap}
            </a>
            <span aria-hidden="true">·</span>
            <span>{t.footer.githubNote}</span>
          </div>
        </div>
      </footer>

      {/* Live Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#121215]/95 border border-amber-500/40 text-xs font-medium text-zinc-100 shadow-2xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
