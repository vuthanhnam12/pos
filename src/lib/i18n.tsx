import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { setFormatLang } from './format'

export type Lang = 'vi' | 'cs'

// Bản dịch: tiếng Việt là "khóa" gốc, map sang tiếng Séc.
// Chuỗi nào không có trong map sẽ tự fallback về tiếng Việt.
const CS: Record<string, string> = {
  // Chung / Layout
  'Quản lý tạp hóa': 'Správa obchodu',
  'Tạp hóa VinaSoft': 'Obchod VinaSoft',
  'Bán hàng': 'Prodej',
  'Hàng hóa': 'Zboží',
  'Liệt kê tổng thu': 'Přehled tržeb',
  'Cài đặt': 'Nastavení',
  'Thu gọn': 'Sbalit',
  'Thu ngân': 'Pokladní',
  'Ca hôm nay': 'Dnešní směna',
  'Tìm hàng hóa, mã vạch, hóa đơn…': 'Hledat zboží, čárový kód, účtenku…',
  'Ngôn ngữ': 'Jazyk',
  'Tiếng Việt': 'Vietnamština',
  'Tiếng Séc': 'Čeština',
  'Chế độ tối': 'Tmavý režim',
  'Chế độ sáng': 'Světlý režim',
  'Giao diện': 'Vzhled',
  'Chọn nền sáng hoặc tối': 'Vyberte světlé nebo tmavé pozadí',
  Sáng: 'Světlý',
  Tối: 'Tmavý',

  // Danh mục
  'Tất cả': 'Vše',
  'Rượu mạnh': 'Lihoviny',
  Bia: 'Pivo',
  Vang: 'Víno',
  'Nước giải khát': 'Nápoje',
  'Thuốc lá': 'Cigarety',
  'Bánh kẹo': 'Cukrovinky',
  'Thực phẩm': 'Potraviny',
  'Đồ ăn châu Á': 'Asijské jídlo',
  'Trái cây': 'Ovoce',
  'Mỹ phẩm': 'Kosmetika',
  'Đồ gia dụng': 'Domácí potřeby',
  'Kem & Đồ lạnh': 'Zmrzlina a mražené',
  'Rau củ': 'Zelenina',
  'Bánh mì': 'Pečivo',
  'Chó mèo': 'Pro mazlíčky',
  Khác: 'Ostatní',

  // POS
  'Tìm hàng hóa hoặc quét mã vạch…': 'Hledat zboží nebo naskenovat kód…',
  'Quét mã': 'Skenovat',
  'Không tìm thấy hàng hóa phù hợp.': 'Nenalezeno žádné zboží.',
  'gõ tìm kiếm hoặc quét mã vạch để thu hẹp.': 'zadejte hledání nebo naskenujte kód pro zúžení.',
  'Hiển thị': 'Zobrazeno',
  'mặt hàng': 'položek',
  'Đơn hàng': 'Objednávka',
  'Hóa đơn': 'Účtenka',
  'Khách lẻ': 'Běžný zákazník',
  'sản phẩm': 'položek',
  'Xóa hết': 'Vymazat vše',
  'Chưa có sản phẩm nào.': 'Zatím žádné položky.',
  'Quét mã hoặc chạm vào hàng hóa để thêm.': 'Naskenujte kód nebo klepněte na zboží.',
  'Tạm tính (chưa thuế)': 'Základ bez DPH',
  'Làm tròn': 'Zaokrouhlení',
  // Hóa đơn (účtenka)
  'Số hóa đơn': 'Číslo dokladu',
  'Bảng kê thuế VAT': 'Rekapitulace DPH',
  Mức: 'Sazba',
  'Cơ sở thuế': 'Základ',
  Thuế: 'Daň',
  'Phương thức thanh toán': 'Způsob platby',
  'Cảm ơn quý khách!': 'Děkujeme za nákup!',
  'Hóa đơn thuế đơn giản (≤ 10 000 Kč).': 'Zjednodušený daňový doklad (≤ 10 000 Kč).',
  In: 'Tisk',
  'Hoàn tất': 'Dokončit',
  'Thuế VAT': 'DPH',
  'Khách phải trả': 'K úhradě',
  'Tiền mặt': 'Hotově',
  Thẻ: 'Karta',
  'Thanh toán': 'Zaplatit',

  // Hàng hóa
  'danh mục': 'kategorií',
  'Thêm hàng hóa': 'Přidat zboží',
  'Tìm theo tên hoặc mã vạch…': 'Hledat podle názvu nebo kódu…',
  'Danh mục': 'Kategorie',
  ĐVT: 'MJ',
  'Giá lẻ': 'Maloobchod',
  'Giá sỉ': 'Velkoobchod',
  cân: 'váha',
  cọc: 'záloha',
  'Không tìm thấy hàng hóa.': 'Žádné zboží.',
  trong: 'z',
  Trước: 'Předchozí',
  Sau: 'Další',
  Trang: 'Strana',

  // Liệt kê tổng thu
  'Tổng kết két theo ngày · 7 ngày gần nhất': 'Denní uzávěrka · posledních 7 dní',
  'In tổng kết': 'Tisk uzávěrky',
  'Xuất Excel': 'Export Excel',
  'Tổng thu (7 ngày)': 'Tržby (7 dní)',
  'Không tiền mặt': 'Bezhotovostně',
  'Lợi nhuận': 'Zisk',
  'Tổng thu theo giờ — hôm nay': 'Tržby po hodinách — dnes',
  'Giờ cao điểm: 20h': 'Špička: 20h',
  'Tổng kết két theo ngày': 'Denní uzávěrky',
  Ngày: 'Datum',
  'Số HĐ': 'Účtenky',
  'Mang đi': 'S sebou',
  'Đã hủy': 'Storno',
  'Tổng thu': 'Tržba',
  'Tổng cộng': 'Celkem',

  // Cài đặt
  'Cấu hình cửa hàng, máy in, thuế và sao lưu': 'Nastavení obchodu, tiskárny, daní a zálohování',
  'Thông tin cửa hàng': 'Údaje obchodu',
  'Tên, địa chỉ, logo, chi nhánh': 'Název, adresa, logo, pobočka',
  'Máy in & hóa đơn': 'Tiskárna a účtenky',
  'Khổ giấy, mẫu hóa đơn, máy in bếp': 'Formát papíru, šablona účtenky, tiskárna kuchyně',
  'Thuế & giá': 'Daně a ceny',
  'VAT, làm tròn, bảng giá': 'DPH, zaokrouhlení, ceník',
  'Sao lưu dữ liệu': 'Zálohování dat',
  'Sao lưu tự động, khôi phục': 'Automatické zálohování, obnova',
  'Chọn ngôn ngữ hiển thị của phần mềm': 'Vyberte jazyk rozhraní',
  'Tên cửa hàng': 'Název obchodu',
  'Số điện thoại': 'Telefon',
  'Địa chỉ': 'Adresa',
  'Giá đã gồm VAT': 'Ceny jsou včetně DPH',
  'Giá niêm yết đã bao gồm thuế (21% / 12%)': 'Uvedené ceny jsou včetně DPH (21 % / 12 %)',
  'Làm tròn tiền mặt': 'Zaokrouhlit hotovost',
  'Làm tròn về koruna nguyên (haléř đã bãi bỏ)': 'Zaokrouhlit na celé koruny (haléře zrušeny)',
  'Thuế suất cơ bản (%)': 'Základní sazba (%)',
  'Thuế suất giảm (%)': 'Snížená sazba (%)',
  'Sao lưu tự động': 'Automatické zálohování',
  'Hằng ngày lúc 23:00': 'Denně ve 23:00',
  'Sao lưu ngay': 'Zálohovat nyní',
  'Khôi phục từ file': 'Obnovit ze souboru',
  'Phần cấu hình chi tiết sẽ hoàn thiện ở bước tiếp theo.': 'Podrobné nastavení bude doplněno v dalším kroku.',
  'Lần sao lưu gần nhất:': 'Poslední záloha:',
  'Dung lượng': 'Velikost',
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: string) => string }
const LangCtx = createContext<Ctx>({ lang: 'vi', setLang: () => {}, t: (s) => s })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'vi')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setFormatLang(l)
    setLangState(l)
    localStorage.setItem('lang', l)
  }
  const t = (s: string) => (lang === 'vi' ? s : CS[s] ?? s)

  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

export const useT = () => useContext(LangCtx)

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'cs', label: 'Tiếng Séc', flag: '🇨🇿' },
]
