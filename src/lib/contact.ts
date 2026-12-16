export const CONTACT_WHATSAPP_NUMBER = '6289526090649'
export const CONTACT_EMAIL = 'evidwijaya@gmail.com'

const MAX_FIELD_LEN = 120
const MAX_NOTE_LEN = 500

export function sanitizeField(value: string, maxLen = MAX_FIELD_LEN): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen)
}

export function buildWhatsAppOrderUrl(packageName: string, priceLabel: string): string {
  const safePkg = sanitizeField(packageName, 140)
  const safePrice = sanitizeField(priceLabel, 60)
  const text = `Halo Evid, saya tertarik dengan ${safePkg} (${safePrice}). Saya sudah menyiapkan brief singkat dan ingin diskusi lebih lanjut.`
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function buildWhatsAppBriefUrl(params: {
  name: string
  service: string
  message: string
}): string {
  const safeName = sanitizeField(params.name, 80) || 'Calon Klien'
  const safeService = sanitizeField(params.service, 100) || 'Diskusi Proyek'
  const safeMsg = sanitizeField(params.message, MAX_NOTE_LEN) || 'Halo Evid, saya ingin konsultasi proyek.'
  const lines = [
    `Halo Evid (@epidoey), saya ${safeName}.`,
    `Layanan: ${safeService}`,
    `Brief singkat: ${safeMsg}`,
  ].join('\n')
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
}

export function buildStoryReplyUrl(slideTitle: string, message: string): string {
  const safeSlide = sanitizeField(slideTitle, 80)
  const safeMsg = sanitizeField(message, 280)
  const text = safeMsg
    ? `Halo Evid, balas dari Story "${safeSlide}": ${safeMsg}`
    : `Halo Evid, saya baru lihat Quick Review Story "${safeSlide}" di portofoliomu dan ingin diskusi!`
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function buildOrderTicketWhatsAppUrl(params: {
  categoryLabel: string
  packageName: string
  price: string
  formatOption?: string
  clientName: string
  timeline: string
  brief: string
}): string {
  const safeCat = sanitizeField(params.categoryLabel, 80)
  const safePkg = sanitizeField(params.packageName, 100)
  const safePrice = sanitizeField(params.price, 40)
  const safeFormat = params.formatOption ? sanitizeField(params.formatOption, 100) : ''
  const safeClient = sanitizeField(params.clientName, 80) || 'Calon Klien'
  const safeTimeline = sanitizeField(params.timeline, 60) || 'Fleksibel'
  const safeBrief = sanitizeField(params.brief, MAX_NOTE_LEN) || 'Brief akan didiskusikan via chat.'

  const lines = [
    `Halo Evid (@epidoey), saya ingin booking layanan:`,
    `• Layanan: ${safeCat}`,
    `• Paket: ${safePkg} (${safePrice})`,
    ...(safeFormat ? [`• Format: ${safeFormat}`] : []),
    `• Nama / Brand: ${safeClient}`,
    `• Target Tayang: ${safeTimeline}`,
    `• Ringkasan Brief: ${safeBrief}`,
    `• Termasuk Gratis 4x Tiket Revisi (minor).`,
  ].join('\n')

  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
}
