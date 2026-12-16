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
  const text = `Hai Evid! Aku habis lihat portofoliomu dan tertarik ngobrol soal ${safePkg} (${safePrice}). Brief singkatnya udah ada, boleh diskusi bentar?`
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function buildWhatsAppBriefUrl(params: {
  name: string
  service: string
  message: string
}): string {
  const safeName = sanitizeField(params.name, 80) || 'Teman Baru'
  const safeService = sanitizeField(params.service, 100) || 'Ngobrol Proyek / Kolaborasi'
  const safeMsg = sanitizeField(params.message, MAX_NOTE_LEN) || 'Hai Evid, yuk ngobrol sebentar soal proyek atau kerja sama.'
  const lines = [
    `Hai Evid (@epidoey), aku ${safeName}.`,
    `Topik / Layanan: ${safeService}`,
    `Cerita singkatnya: ${safeMsg}`,
  ].join('\n')
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
}

export function buildStoryReplyUrl(slideTitle: string, message: string): string {
  const safeSlide = sanitizeField(slideTitle, 80)
  const safeMsg = sanitizeField(message, 280)
  const text = safeMsg
    ? `Hai Evid, habis lihat Story "${safeSlide}": ${safeMsg}`
    : `Hai Evid, baru selesai swipe Story "${safeSlide}" di portofoliomu—yuk ngobrol!`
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
  const safeClient = sanitizeField(params.clientName, 80) || 'Teman Baru'
  const safeTimeline = sanitizeField(params.timeline, 60) || 'Fleksibel'
  const safeBrief = sanitizeField(params.brief, MAX_NOTE_LEN) || 'Nanti kita obrolin detailnya di chat ya.'

  const lines = [
    `Hai Evid (@epidoey), aku habis susun tiket order di portofoliomu:`,
    `• Layanan: ${safeCat}`,
    `• Paket: ${safePkg} (${safePrice})`,
    ...(safeFormat ? [`• Format: ${safeFormat}`] : []),
    `• Dari: ${safeClient}`,
    `• Target waktu: ${safeTimeline}`,
    `• Brief singkat: ${safeBrief}`,
    `• Termasuk Gratis 4x Tiket Revisi (minor).`,
  ].join('\n')

  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
}
