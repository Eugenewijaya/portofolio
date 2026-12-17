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
import { DICT_EN } from '../i18n/dict-en'
import { DICT_ID } from '../i18n/dict-id'
import { DICT_ZH } from '../i18n/dict-zh'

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

    // Privacy check: public CV PDF must not be exposed on the live web
    expect(existsSync(resolve(publicDir, 'EVID_WIJAYA_CV_2026.pdf'))).toBe(false)
  })

  it('protects personal privacy (uses evidhuang@gmail.com and exposes zero phone numbers)', () => {
    expect(PROFILE.email).toBe('evidhuang@gmail.com')
    const serialized = JSON.stringify({ PROFILE, STORY_SLIDES, DICT_ID, DICT_EN, DICT_ZH })
    expect(serialized).not.toContain('6289526090649')
    expect(serialized).not.toContain('0895 2609 0649')
    expect(serialized).not.toContain('856-7822-903')
    expect(serialized).not.toContain('evidwijaya@gmail.com')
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

  it('maintains 100% i18n parity across ID, EN, and ZH-CN dictionaries with zero forbidden strings', () => {
    const dicts = [
      { code: 'id', dict: DICT_ID },
      { code: 'en', dict: DICT_EN },
      { code: 'zh', dict: DICT_ZH },
    ] as const

    for (const { code, dict } of dicts) {
      const serialized = JSON.stringify(dict).toLowerCase()
      expect(serialized, `${code} must not mention gemini neon`).not.toContain('gemini neon')
      expect(serialized, `${code} must not mention carbon`).not.toContain('carbon')
      expect(serialized, `${code} must not contain ig story meta-label`).not.toContain('ig story')

      expect(Object.keys(dict.chapters), `${code} chapters`).toHaveLength(7)
      expect(dict.hero.highlightLabels, `${code} highlight labels`).toHaveLength(5)
      expect(dict.hero.metrics, `${code} metrics`).toHaveLength(4)
      expect(dict.craft.hats, `${code} Palugada hats`).toHaveLength(7)
      expect(dict.craft.tracks, `${code} dual tracks`).toHaveLength(2)
      expect(dict.tour.stations, `${code} studio stations`).toHaveLength(5)
      expect(dict.career.timeline, `${code} career timeline`).toHaveLength(6)
      expect(dict.story.slides, `${code} story slides`).toHaveLength(8)
      expect(dict.wizard.steps, `${code} wizard steps`).toHaveLength(4)
      expect(dict.ratecard.steps, `${code} cooperation steps`).toHaveLength(5)

      for (const project of PROJECTS) {
        expect(
          dict.works.projects[project.id],
          `${code} missing translation for project ${project.id}`,
        ).toBeDefined()
      }

      for (const cat of RATECARDS) {
        const catLoc = dict.ratecard.categories[cat.id]
        expect(catLoc, `${code} missing ratecard category ${cat.id}`).toBeDefined()
        for (const pkg of cat.packages) {
          expect(
            catLoc.packages[pkg.id],
            `${code} missing ratecard package ${pkg.id}`,
          ).toBeDefined()
        }
      }
    }
  })
})

