import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  BRAND_LOGOS,
  CHAPTERS,
  COLLAGE_ASSETS,
  CREATIVE_PROOF,
  DUAL_TRACKS,
  PALUGADA_ROLES,
  PARTNER_LOGOS,
  PROFILE,
  PROJECTS,
  RATECARDS,
  REVISION_POLICY,
  STORY_SLIDES,
  STUDIO_TOUR_STATIONS,
} from './portfolio'

const publicDir = resolve(process.cwd(), 'public')

describe('portfolio data integrity & local asset existence', () => {
  it('contains exact verified ratecard pricing, 4x revision quota, and zero Gemini Neon/Carbon codenames', () => {
    const videoCat = RATECARDS.find((c) => c.id === 'video')
    const webCat = RATECARDS.find((c) => c.id === 'web')
    expect(videoCat).toBeDefined()
    expect(webCat).toBeDefined()

    const serialized = JSON.stringify({ PROFILE, DUAL_TRACKS, STUDIO_TOUR_STATIONS, RATECARDS, STORY_SLIDES })
    expect(serialized.toLowerCase()).not.toContain('gemini neon')
    expect(serialized.toLowerCase()).not.toContain('carbon')

    const videoPrices = videoCat?.packages.map((p) => p.price)
    expect(videoPrices).toContain('Rp 1.600.000')
    expect(videoPrices).toContain('Rp 185.000')

    const webPrices = webCat?.packages.map((p) => p.price)
    expect(webPrices).toContain('Rp 500.000')
    expect(webPrices).toContain('Rp 300.000')

    for (const cat of RATECARDS) {
      for (const pkg of cat.packages) {
        expect(pkg.highlights.join(' ')).toContain('4x Tiket Revisi')
      }
    }
  })

  it('defines both Minor and Major revision examples for Video and Web', () => {
    expect(REVISION_POLICY.minor.videoExamples.length).toBeGreaterThanOrEqual(3)
    expect(REVISION_POLICY.minor.webExamples.length).toBeGreaterThanOrEqual(3)
    expect(REVISION_POLICY.major.videoExamples.length).toBeGreaterThanOrEqual(3)
    expect(REVISION_POLICY.major.webExamples.length).toBeGreaterThanOrEqual(3)
  })

  it('verifies every referenced local asset (including all 46 tech stack SVGs, halftone cutouts, Reels & partner logos) exists in public/', () => {
    const paths = [
      PROFILE.avatarStudio,
      PROFILE.avatarCandid,
      PROFILE.cvPdfUrl,
      ...Object.values(COLLAGE_ASSETS),
      ...BRAND_LOGOS.map((b) => b.file),
      ...DUAL_TRACKS.flatMap((t) => [t.illustration, t.lottiePath, ...t.logos]),
      ...STUDIO_TOUR_STATIONS.flatMap((s) => [s.illustration, s.sticker, ...s.logos]),
      ...PROJECTS.map((p) => p.image),
      CREATIVE_PROOF.starChampsGrid,
      CREATIVE_PROOF.starChampsProfile,
      CREATIVE_PROOF.evidReading,
      ...CREATIVE_PROOF.reels.map((r) => r.image),
      ...CREATIVE_PROOF.events.map((e) => e.image),
      ...PARTNER_LOGOS.map((p) => p.file),
      ...RATECARDS.flatMap((r) => [r.illustration, r.lottiePath]),
      '/illustrations/cloud-hosting.svg',
      '/illustrations/revision-guide.svg',
      '/illustrations/launch.svg',
    ]

    for (const assetPath of paths) {
      const fullPath = resolve(publicDir, assetPath.replace(/^\//, ''))
      expect(existsSync(fullPath), `Missing local asset: ${assetPath}`).toBe(true)
    }
  })

  it('has complete chapters, studio stations, full tech stack, roles, slides, projects & partner logos', () => {
    expect(CHAPTERS).toHaveLength(7)
    expect(STUDIO_TOUR_STATIONS).toHaveLength(5)
    expect(STORY_SLIDES).toHaveLength(8)
    expect(PROJECTS).toHaveLength(14)
    expect(PARTNER_LOGOS).toHaveLength(8)
    expect(PALUGADA_ROLES.length).toBeGreaterThanOrEqual(5)
    expect(BRAND_LOGOS.length).toBeGreaterThanOrEqual(40)
  })
})
