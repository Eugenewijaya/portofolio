import { describe, expect, it } from 'vitest'
import {
  buildEmailBriefUrl,
  buildEmailOrderUrl,
  buildOrderTicketEmailUrl,
  buildStoryReplyUrl,
  CONTACT_EMAIL,
  sanitizeField,
} from './contact'

describe('contact helpers', () => {
  it('uses evidhuang@gmail.com as the public email contact', () => {
    expect(CONTACT_EMAIL).toBe('evidhuang@gmail.com')
  })

  it('sanitizes line breaks and caps field length', () => {
    const raw = 'Halo\r\n\tEvid   ' + 'a'.repeat(200)
    const cleaned = sanitizeField(raw, 40)
    expect(cleaned.length).toBe(40)
    expect(cleaned).not.toContain('\n')
    expect(cleaned).not.toContain('\r')
  })

  it('builds a properly encoded Email order URL without exposing any phone number', () => {
    const url = buildEmailOrderUrl('Paket 12 Video Konten', 'Rp 1.600.000')
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true)
    expect(url).not.toContain('wa.me')
    expect(url).not.toContain('6289526090649')
    expect(decodeURIComponent(url)).toContain('Paket 12 Video Konten')
    expect(decodeURIComponent(url)).toContain('Rp 1.600.000')
  })

  it('builds a safe Email brief URL even with special characters', () => {
    const url = buildEmailBriefUrl({
      name: 'Klien <script>alert(1)</script>',
      service: 'Web Company Profile — Basic',
      message: 'Butuh web & hosting 1 tahun',
    })
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true)
    expect(url).not.toContain('<script>')
  })

  it('builds a quick-intro reply email URL with slide context', () => {
    const url = buildStoryReplyUrl('AI Editor Social Media', 'Mau tanya slot 12 video')
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true)
    expect(decodeURIComponent(url)).toContain('AI Editor Social Media')
    expect(decodeURIComponent(url)).toContain('Mau tanya slot 12 video')
  })

  it('builds a structured Booking Wizard Email ticket with 4x revision guarantee', () => {
    const url = buildOrderTicketEmailUrl({
      categoryLabel: 'AI Editor Social Media',
      packageName: 'Paket 12 Video Konten',
      price: 'Rp 1.600.000',
      formatOption: 'A-Roll Real Talent + B-Roll Animation',
      clientName: 'Budi Kopi',
      timeline: 'Minggu ini',
      brief: '12 video edukasi kopi untuk Reels',
    })
    const decoded = decodeURIComponent(url)
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true)
    expect(decoded).toContain('Paket 12 Video Konten')
    expect(decoded).toContain('A-Roll Real Talent + B-Roll Animation')
    expect(decoded).toContain('Gratis 4x Tiket Revisi')
  })
})

