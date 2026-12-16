import { describe, expect, it } from 'vitest'
import {
  buildOrderTicketWhatsAppUrl,
  buildStoryReplyUrl,
  buildWhatsAppBriefUrl,
  buildWhatsAppOrderUrl,
  CONTACT_WHATSAPP_NUMBER,
  sanitizeField,
} from './contact'

describe('contact helpers', () => {
  it('sanitizes line breaks and caps field length', () => {
    const raw = 'Halo\r\n\tEvid   ' + 'a'.repeat(200)
    const cleaned = sanitizeField(raw, 40)
    expect(cleaned.length).toBe(40)
    expect(cleaned).not.toContain('\n')
    expect(cleaned).not.toContain('\r')
  })

  it('builds a properly encoded WhatsApp order URL', () => {
    const url = buildWhatsAppOrderUrl('Paket 12 Video Konten', 'Rp 1.600.000')
    expect(url.startsWith(`https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=`)).toBe(true)
    expect(decodeURIComponent(url)).toContain('Paket 12 Video Konten')
    expect(decodeURIComponent(url)).toContain('Rp 1.600.000')
  })

  it('builds a safe WhatsApp brief URL even with special characters', () => {
    const url = buildWhatsAppBriefUrl({
      name: 'Klien <script>alert(1)</script>',
      service: 'Web Company Profile — Basic',
      message: 'Butuh web & hosting 1 tahun',
    })
    expect(url.startsWith(`https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=`)).toBe(true)
    expect(url).not.toContain('<script>')
  })

  it('builds an IG Story reply URL with slide context', () => {
    const url = buildStoryReplyUrl('AI Editor Social Media', 'Mau tanya slot 12 video')
    expect(decodeURIComponent(url)).toContain('AI Editor Social Media')
    expect(decodeURIComponent(url)).toContain('Mau tanya slot 12 video')
  })

  it('builds a structured Booking Wizard WhatsApp ticket with 4x revision guarantee', () => {
    const url = buildOrderTicketWhatsAppUrl({
      categoryLabel: 'AI Editor Social Media',
      packageName: 'Paket 12 Video Konten',
      price: 'Rp 1.600.000',
      formatOption: 'A-Roll Real Talent + B-Roll Animation',
      clientName: 'Budi Kopi',
      timeline: 'Minggu ini',
      brief: '12 video edukasi kopi untuk Reels',
    })
    const decoded = decodeURIComponent(url)
    expect(url.startsWith(`https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=`)).toBe(true)
    expect(decoded).toContain('Paket 12 Video Konten')
    expect(decoded).toContain('A-Roll Real Talent + B-Roll Animation')
    expect(decoded).toContain('Gratis 4x Tiket Revisi')
  })
})
