interface TornPaperDividerProps {
  /** Background color of the section ABOVE the tear */
  topColor: string
  /** Background color of the section BELOW the tear */
  bottomColor: string
  /** Flip horizontal variant for organic alternation */
  flip?: boolean
}

/**
 * Tactile ripped-paper seam between contrasting Ocean Teal and Warm Editorial Cream sections.
 */
export default function TornPaperDivider({
  topColor,
  bottomColor,
  flip = false,
}: TornPaperDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className="relative w-full h-6 sm:h-8 overflow-hidden leading-none select-none -my-px z-[4]"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className={`w-full h-full block ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          fill={bottomColor}
          d="M0,26 L28,18 L64,29 L98,14 L142,24 L186,12 L224,27 L270,16 L312,30 L358,15 L402,26 L448,13 L496,28 L542,17 L590,25 L638,11 L684,29 L734,16 L782,27 L830,14 L878,26 L926,18 L976,30 L1024,13 L1074,25 L1122,15 L1172,28 L1220,16 L1270,27 L1320,12 L1368,26 L1410,17 L1440,24 L1440,48 L0,48 Z"
        />
      </svg>
    </div>
  )
}
