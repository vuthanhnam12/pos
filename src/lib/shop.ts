// Thông tin cửa hàng dùng cho hóa đơn (daňový doklad) và trang Cài đặt.
// Trong app thật, các trường này lưu ở cấu hình/DB; ở đây để hằng số mẫu.

export type ShopInfo = {
  name: string
  address: string
  ico: string // IČO — mã số định danh doanh nghiệp
  dic: string // DIČ — mã số thuế VAT (bắt buộc với người nộp thuế VAT)
  phone: string
}

export const shop: ShopInfo = {
  name: 'Tạp hóa VinaSoft',
  address: 'Václavské náměstí 1, 110 00 Praha 1',
  ico: '12345678',
  dic: 'CZ12345678',
  phone: '+420 123 456 789',
}

// Ký hiệu mức thuế trên hóa đơn (kiểu Séc): 21% = A, 12% = B, 0% = C.
export const vatLetter = (rate: number): string =>
  rate >= 21 ? 'A' : rate >= 12 ? 'B' : 'C'

// Sinh số hóa đơn tăng dần trong phiên (demo): "2026-002050".
let counter = 2049
export const nextReceiptNo = (): string =>
  `${new Date().getFullYear()}-${String(++counter).padStart(6, '0')}`
