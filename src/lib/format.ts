// Định dạng dùng chung cho toàn app. Tiền tệ: Kč (Czech koruna).
// Ngày/giờ và nhãn rút gọn đổi theo ngôn ngữ hiện tại; i18n gọi setFormatLang khi đổi ngôn ngữ.

type Lang = 'vi' | 'cs'

let activeLang: Lang = (() => {
  try {
    return (localStorage.getItem('lang') as Lang) || 'vi'
  } catch {
    return 'vi'
  }
})()

// i18n gọi hàm này đồng bộ trong setLang để format luôn dùng đúng ngôn ngữ.
export const setFormatLang = (l: Lang): void => {
  activeLang = l
}

const dateLocale = (): string => (activeLang === 'vi' ? 'vi-VN' : 'cs-CZ')

// Tiền luôn theo Kč (cs-CZ). Hiện tối đa 2 chữ số thập phân, không ép số 0 thừa:
// 319,90 Kč giữ nguyên phần lẻ; 320 Kč không bị thành "320,00 Kč".
export const formatMoney = (n: number): string =>
  new Intl.NumberFormat('cs-CZ', {
    style: 'currency',
    currency: 'CZK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n)

export const formatNumber = (n: number): string => new Intl.NumberFormat('cs-CZ').format(n)

export const formatShortMoney = (n: number): string => {
  const vi = activeLang === 'vi'
  const fmt = (x: number): string => x.toFixed(1).replace('.0', '').replace('.', vi ? '.' : ',')
  if (n >= 1_000_000) return fmt(n / 1_000_000) + (vi ? ' tr' : ' mil.')
  if (n >= 1_000) return fmt(n / 1_000) + (vi ? 'k' : ' tis.')
  return formatNumber(n)
}

export const formatDate = (d: Date | string): string =>
  new Intl.DateTimeFormat(dateLocale(), { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(d))

export const formatTime = (d: Date | string): string =>
  new Intl.DateTimeFormat(dateLocale(), { hour: '2-digit', minute: '2-digit' }).format(new Date(d))

export const cn = (...parts: (string | false | null | undefined)[]): string => parts.filter(Boolean).join(' ')
