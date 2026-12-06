import type { ArtFormId } from '../art/engine';
import type { CopyBundle } from '../i18n';

interface FormGalleryStripProps {
  activeForm: ArtFormId;
  onSelectForm: (form: ArtFormId) => void;
  formsCopy: CopyBundle['forms'];
  sectionLabel: string;
}

const FORM_ORDER: ArtFormId[] = [
  'book-waves',
  'cranial-profile',
  'dream-architecture',
  'synaptic-botanical',
  'lucid-horizon',
];

function FormGlyph({ form, active }: { form: ArtFormId; active: boolean }) {
  const stroke = active ? '#f59e0b' : '#a1a1aa';

  if (form === 'book-waves') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <path
          d="M4 22C10 12 16 12 20 20C24 28 30 28 36 18"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M4 27C10 18 16 18 20 24C24 30 30 30 36 22"
          stroke={stroke}
          strokeOpacity="0.5"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (form === 'cranial-profile') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <path
          d="M14 34C14 29 11 26 10 21C8 14 12 7 20 7C26 7 30 11 30 16L33 21L29 22L29 27C29 29 27 30 24 30L23 34"
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="17" r="2" fill={stroke} />
      </svg>
    );
  }

  if (form === 'dream-architecture') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="13" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.25" />
        <circle cx="20" cy="20" r="8.5" stroke={stroke} strokeWidth="1.6" />
        <circle cx="20" cy="20" r="3.5" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.25" />
      </svg>
    );
  }

  if (form === 'synaptic-botanical') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="2" fill={stroke} />
        <circle cx="20" cy="10" r="1.5" fill={stroke} />
        <circle cx="29" cy="16" r="1.5" fill={stroke} />
        <circle cx="26" cy="27" r="1.5" fill={stroke} />
        <circle cx="14" cy="27" r="1.5" fill={stroke} />
        <circle cx="11" cy="16" r="1.5" fill={stroke} />
        <path
          d="M20 10L29 16L26 27L14 27L11 16Z"
          stroke={stroke}
          strokeOpacity="0.6"
          strokeWidth="1.25"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
      <path d="M12 7C15 16 9 24 12 33" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 7C23 16 17 24 20 33" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
      <path d="M28 7C31 16 25 24 28 33" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FormGalleryStrip({
  activeForm,
  onSelectForm,
  formsCopy,
  sectionLabel,
}: FormGalleryStripProps) {
  return (
    <section
      id="forms"
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-14 border-t border-white/[0.08]"
      aria-label={sectionLabel}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {FORM_ORDER.map((formId, idx) => {
          const item = formsCopy[formId];
          const isActive = activeForm === formId;
          return (
            <button
              key={formId}
              type="button"
              onClick={() => {
                onSelectForm(formId);
                document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`group text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2 ${
                isActive
                  ? 'bg-[#121216] border-amber-500/45 shadow-[0_0_24px_rgba(245,158,11,0.08)]'
                  : 'bg-[#09090b] border-white/[0.08] hover:border-white/20 hover:bg-[#0e0e11]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-mono tabular-nums text-zinc-500">
                  0{idx + 1}
                </span>
                <FormGlyph form={formId} active={isActive} />
              </div>
              <div>
                <h3
                  className={`text-sm font-semibold tracking-tight ${
                    isActive ? 'text-amber-400' : 'text-zinc-100 group-hover:text-white'
                  }`}
                >
                  {item.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                  {item.description}
                </p>
                <p className="mt-3 text-[11px] text-zinc-500">{item.cycle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
