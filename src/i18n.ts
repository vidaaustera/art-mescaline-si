import type { ArtFormId, PaletteId } from './art/engine';

export type Lang = 'en' | 'es';

export interface CopyBundle {
  nav: {
    studio: string;
    forms: string;
    book: string;
    architecture: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
    printSpec: string;
    ephemeral: string;
  };
  controls: {
    generate: string;
    downloadWeb: string;
    downloadPrint: string;
    play: string;
    pause: string;
    copy: string;
    copied: string;
    downloaded: string;
    downloadError: string;
    formLabel: string;
    paletteLabel: string;
    amplitudeLabel: string;
    densityLabel: string;
    shortcutHint: string;
  };
  forms: Record<
    ArtFormId,
    {
      name: string;
      short: string;
      description: string;
      cycle: string;
    }
  >;
  palettes: Record<PaletteId, string>;
  book: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    formatKindle: string;
    formatPaperback: string;
    ctaKindle: string;
    ctaPaperback: string;
    specs: Array<{ label: string; value: string }>;
    caption: string;
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      index: string;
      title: string;
      body: string;
    }>;
  };
  footer: {
    ecosystem: string;
    tagline: string;
    sitemap: string;
    githubNote: string;
  };
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    nav: {
      studio: 'Studio',
      forms: 'Forms',
      book: 'The Book',
      architecture: 'Architecture',
      cta: 'Get the Book',
    },
    hero: {
      eyebrow: 'VA Studio Presents',
      title: 'Neural Resonance',
      lede: 'Living algorithmic interpretations of mental clarity, microdosing cadence, and sleep architecture. Each artifact evolves in real time and renders at 2400px signed by mescaline.si.',
      printSpec: '2400 × 2400 px · Wallpaper & Print Ready @ 300 DPI',
      ephemeral:
        'Available in this iteration. Each 32-bit seed captures a singular resonance in motion.',
    },
    controls: {
      generate: 'New Resonance',
      downloadWeb: 'Web (JPEG)',
      downloadPrint: 'Print (PNG)',
      play: 'Play Motion',
      pause: 'Pause Motion',
      copy: 'Copy',
      copied: 'copied to clipboard',
      downloaded: 'Artifact saved at 2400 × 2400 px',
      downloadError: 'Export failed. Please try again.',
      formLabel: 'Algorithmic Form',
      paletteLabel: 'Chromatic Field',
      amplitudeLabel: 'Wave Amplitude',
      densityLabel: 'Harmonic Density',
      shortcutHint: 'Press G for new seed · Space to pause motion',
    },
    forms: {
      'book-waves': {
        name: 'Book Harmonics',
        short: 'Book Waves',
        description:
          'The original dual-sine superposition from the monograph, now breathing continuously in phase.',
        cycle: 'Original Edition · Alpha–Theta',
      },
      'cranial-profile': {
        name: 'Neural Profile',
        short: 'Human Head',
        description:
          'Figurative cranial silhouette filled with ascending prefrontal currents and limbic dream filaments.',
        cycle: 'Figurative · Prefrontal Clarity',
      },
      'dream-architecture': {
        name: 'Dream Architecture',
        short: 'REM Cycles',
        description:
          'Concentric Fourier interference mandalas tracing 90-minute nocturnal sleep cycles.',
        cycle: 'Nocturnal · REM Resonance',
      },
      'synaptic-botanical': {
        name: 'Synaptic Clarity',
        short: 'Phyllotaxis',
        description:
          'Golden-angle botanical geometry merged with interconnected synaptic clarity nodes.',
        cycle: 'Botanical · Golden Ratio',
      },
      'lucid-horizon': {
        name: 'Lucid Horizon',
        short: 'Dawn Field',
        description:
          'Vertical harmonic ribbons evoking morning cognitive stillness after restorative sleep.',
        cycle: 'Waking · Delta Recovery',
      },
    },
    palettes: {
      'amber-obsidian': 'Amber Obsidian',
      'botanical-emerald': 'Botanical Emerald',
      'nocturne-gold': 'Nocturne Gold',
      'monolith-ivory': 'Monolith Ivory',
    },
    book: {
      eyebrow: 'Published Monograph',
      title: 'The Book Behind the Algorithm',
      subtitle: 'Kindle Edition & Paperback · Available on Amazon',
      description:
        'A visual and philosophical exploration born from this generative engine: how mathematical wave interference mirrors botanical microdosing, mental clarity, and the nocturnal architecture of dreams.',
      formatKindle: 'Kindle Edition',
      formatPaperback: 'Paperback (Tapa Blanda)',
      ctaKindle: 'Read on Kindle',
      ctaPaperback: 'Order Paperback',
      specs: [
        { label: 'Formats', value: 'Kindle & Paperback' },
        { label: 'Core Theme', value: 'Mental Clarity & Sleep Architecture' },
        { label: 'Visual System', value: 'Deterministic 32-Bit Harmonics' },
        { label: 'Publisher', value: 'Vida Austera Studio' },
      ],
      caption: 'Fig. 1 — Cover edition featuring original Neural Resonance wave synthesis.',
    },
    architecture: {
      eyebrow: 'Mathematical Foundation',
      title: 'Sleep Architecture & Botanical Cadence',
      subtitle:
        'Every composition translates subtle perceptual states into deterministic wave geometry.',
      items: [
        {
          index: '01.',
          title: 'Living Harmonic Interference',
          body: 'Overlapping sinusoidal layers drift smoothly through continuous phase space, capturing the fluid boundary between waking focus and hypnagogic imagery.',
        },
        {
          index: '02.',
          title: 'Figurative & Sacred Geometry',
          body: 'Beyond horizontal waves, cranial contours and phyllotaxis lattices model how microdosed perception sharpens pattern recognition and dream recall.',
        },
        {
          index: '03.',
          title: 'Archival 300 DPI Precision',
          body: 'Pause any moment in the live stream and export an exact 2400 × 2400 px artifact with its hexadecimal seed signature preserved in full clarity.',
        },
      ],
    },
    footer: {
      ecosystem: 'Part of the mescaline.si ecosystem',
      tagline: 'Botanical Microdosing · Mental Clarity · Sleep Architecture',
      sitemap: 'Sitemap',
      githubNote: 'Hosted statically for universal access without regional blocks.',
    },
  },
  es: {
    nav: {
      studio: 'Estudio',
      forms: 'Formas',
      book: 'El Libro',
      architecture: 'Arquitectura',
      cta: 'Ver el Libro',
    },
    hero: {
      eyebrow: 'VA Studio Presenta',
      title: 'Neural Resonance',
      lede: 'Interpretaciones algorítmicas vivas sobre claridad mental, microdosis botánica y arquitectura del sueño. Cada obra fluye en tiempo real y se exporta a 2400px firmada por mescaline.si.',
      printSpec: '2400 × 2400 px · Fondo de Pantalla e Impresión @ 300 DPI',
      ephemeral:
        'Disponible en esta iteración. Cada semilla de 32 bits captura una resonancia irrepetible en movimiento.',
    },
    controls: {
      generate: 'Nueva Resonancia',
      downloadWeb: 'Web (JPEG)',
      downloadPrint: 'Impresión (PNG)',
      play: 'Reanudar Ondas',
      pause: 'Pausar Ondas',
      copy: 'Copiar',
      copied: 'copiado al portapapeles',
      downloaded: 'Artefacto guardado a 2400 × 2400 px',
      downloadError: 'Error al descargar. Inténtalo de nuevo.',
      formLabel: 'Forma Algorítmica',
      paletteLabel: 'Campo Cromático',
      amplitudeLabel: 'Amplitud de Onda',
      densityLabel: 'Densidad Armónica',
      shortcutHint: 'Pulsa G para nueva semilla · Espacio para pausar',
    },
    forms: {
      'book-waves': {
        name: 'Ondas del Libro',
        short: 'Ondas del Libro',
        description:
          'La superposición sinusoidal original del libro, ahora respirando en movimiento continuo.',
        cycle: 'Edición Original · Alfa–Theta',
      },
      'cranial-profile': {
        name: 'Perfil Neural',
        short: 'Cabeza Humana',
        description:
          'Silueta figurativa de una cabeza humana habitada por corrientes prefrontales y filamentos oníricos.',
        cycle: 'Figurativa · Claridad Mental',
      },
      'dream-architecture': {
        name: 'Arquitectura Onírica',
        short: 'Ciclos REM',
        description:
          'Mandalas concéntricos de interferencia Fourier inspirados en los ciclos profundos del sueño REM.',
        cycle: 'Nocturna · Resonancia REM',
      },
      'synaptic-botanical': {
        name: 'Claridad Sináptica',
        short: 'Filotaxis',
        description:
          'Geometría botánica en proporción áurea unida a nodos sinápticos de percepción lúcida.',
        cycle: 'Botánica · Proporción Áurea',
      },
      'lucid-horizon': {
        name: 'Horizonte Lúcido',
        short: 'Alba Mental',
        description:
          'Bandas armónicas verticales que evocan la lucidez y calma cognitiva tras un descanso reparador.',
        cycle: 'Vigilia · Recuperación Delta',
      },
    },
    palettes: {
      'amber-obsidian': 'Ámbar Obsidiana',
      'botanical-emerald': 'Esmeralda Botánica',
      'nocturne-gold': 'Oro Nocturno',
      'monolith-ivory': 'Marfil Monolito',
    },
    book: {
      eyebrow: 'Monografía Publicada',
      title: 'El Libro Detrás del Algoritmo',
      subtitle: 'Edición Kindle y Tapa Blanda · Disponible en Amazon',
      description:
        'Una obra visual y reflexiva nacida de este motor generativo: cómo la interferencia matemática de ondas refleja la microdosis de mescalina, la claridad mental y la arquitectura de los sueños.',
      formatKindle: 'Formato Kindle',
      formatPaperback: 'Tapa Blanda',
      ctaKindle: 'Comprar en Kindle',
      ctaPaperback: 'Pedir Tapa Blanda',
      specs: [
        { label: 'Formatos', value: 'Kindle y Tapa Blanda' },
        { label: 'Eje Temático', value: 'Claridad Mental y Sueños' },
        { label: 'Sistema Visual', value: 'Armónicos Deterministas 32-Bit' },
        { label: 'Editorial', value: 'Vida Austera Studio' },
      ],
      caption: 'Fig. 1 — Portada oficial con síntesis de ondas Neural Resonance.',
    },
    architecture: {
      eyebrow: 'Fundamento Matemático',
      title: 'Arquitectura del Sueño y Cadencia Botánica',
      subtitle:
        'Cada composición traduce estados sutiles de percepción en geometría de ondas determinista.',
      items: [
        {
          index: '01.',
          title: 'Interferencia Armónica Viva',
          body: 'Capas sinusoidales superpuestas fluyen en fase continua, evocando el umbral entre la atención serena y la imaginería hipnagógica.',
        },
        {
          index: '02.',
          title: 'Formas Figurativas y Sagradas',
          body: 'Junto a las ondas del libro, el perfil craneal y la filotaxis modelan cómo la microdosis afina la claridad mental y el recuerdo onírico.',
        },
        {
          index: '03.',
          title: 'Precisión de Archivo 300 DPI',
          body: 'Congela cualquier instante del movimiento y descarga la pieza exacta a 2400 × 2400 px con su firma hexadecimal intacta.',
        },
      ],
    },
    footer: {
      ecosystem: 'Parte del ecosistema mescaline.si',
      tagline: 'Microdosis Botánica · Claridad Mental · Arquitectura del Sueño',
      sitemap: 'Sitemap',
      githubNote: 'Alojamiento estático universal libre de bloqueos regionales.',
    },
  },
};
