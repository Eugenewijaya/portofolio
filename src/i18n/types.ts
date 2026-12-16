export type Locale = 'id' | 'en' | 'zh'

export const LOCALE_META: Record<
  Locale,
  { code: string; shortLabel: string; nativeLabel: string; htmlLang: string }
> = {
  id: { code: 'id', shortLabel: 'ID', nativeLabel: 'Indonesia', htmlLang: 'id' },
  en: { code: 'en', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en' },
  zh: { code: 'zh', shortLabel: '中文', nativeLabel: '简体中文', htmlLang: 'zh-CN' },
}

export const LOCALES: Locale[] = ['id', 'en', 'zh']
