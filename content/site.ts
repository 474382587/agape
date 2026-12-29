// Company details. Change them here and every page updates.
export const site = {
  url: 'https://agapeconsulting.ca',
  name: 'Agape Consulting',
  legalName: 'Agape Consulting Ltd.',
  phone: '778-829-9426',
  phoneLink: '+17788299426',
  email: 'agape-consulting@outlook.com',
}

export type Lang = 'en' | 'zh'

// Paths are written once, in English. Chinese pages live under /zh/.
export const path = (lang: Lang, p = '/') => (lang === 'zh' ? `/zh${p}` : p)
