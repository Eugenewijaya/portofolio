import { COLLAGE_ASSETS } from '../data/portfolio'

const ITEMS = [
  'FULL-STACK WEB & APP',
  'AI VIDEO EDITING',
  'MOTION GRAPHICS',
  'GRAPHIC DESIGN',
  'CLOUD & SYSTEM BUILDER',
  'RUST & NEXT.JS',
  'A BOY WITH PALUGADA',
]

/**
 * High-energy editorial kinetic strip separating major chapters with Canva slash motifs.
 */
export default function KineticMarqueeBanner() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div
      aria-hidden="true"
      className="relative bg-[#CC5731] text-white py-2.5 overflow-hidden border-y border-[#071E2B]/15 select-none z-[5]"
    >
      <div className="marquee-track-fast items-center gap-6 px-4">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-6 shrink-0">
            <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.14em] uppercase whitespace-nowrap">
              {label}
            </span>
            <img
              src={COLLAGE_ASSETS.slashes}
              alt=""
              className="h-3 w-auto brightness-0 invert opacity-75 shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
