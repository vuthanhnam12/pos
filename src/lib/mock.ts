// Mô hình dữ liệu bám sát VINASOFT (cửa hàng tạp hóa người Việt tại Séc).
// Sản phẩm thật được trích từ bảng `zbozi` (xem goods-data.ts).

import { realProducts } from './goods-data'

export type Category = { id: number; name: string; icon: string; vat: number; byWeight?: boolean }

export type Product = {
  id: number
  name: string // nazev
  name2?: string // nazev2 (tên phụ / song ngữ)
  barcode: string // kod
  categoryId: number // kategorieDPH
  price: number // cena (giá lẻ, Kč)
  priceWholesale?: number // CENA2 (giá sỉ)
  vat: number // dph (%)
  unit: string // druhHmotnost / theloai
  weight?: number // vaha
  byWeight?: boolean
  expiry?: string // platnost (HSD)
  bottleDeposit?: number // zalohalahve (cọc vỏ chai)
  origin?: string // zemePuvodu (xuất xứ)
  favorite?: boolean // oblibene
  emoji: string
}

export type CartLine = { product: Product; qty: number; note?: string }

// Danh mục thật (rút gọn từ kategoriezbozi)
export const categories: Category[] = [
  { id: 1, name: 'Tất cả', icon: '🛒', vat: 0 },
  { id: 2, name: 'Rượu mạnh', icon: '🥃', vat: 21 },
  { id: 3, name: 'Bia', icon: '🍺', vat: 21 },
  { id: 4, name: 'Vang', icon: '🍷', vat: 21 },
  { id: 5, name: 'Nước giải khát', icon: '🥤', vat: 21 },
  { id: 6, name: 'Thuốc lá', icon: '🚬', vat: 21 },
  { id: 7, name: 'Bánh kẹo', icon: '🍬', vat: 12 },
  { id: 8, name: 'Thực phẩm', icon: '🥫', vat: 12 },
  { id: 9, name: 'Đồ ăn châu Á', icon: '🍜', vat: 12 },
  { id: 10, name: 'Trái cây', icon: '🍎', vat: 12, byWeight: true },
  { id: 11, name: 'Mỹ phẩm', icon: '💄', vat: 21 },
  { id: 12, name: 'Đồ gia dụng', icon: '🧴', vat: 21 },
  { id: 13, name: 'Kem & Đồ lạnh', icon: '🍦', vat: 12 },
  { id: 14, name: 'Rau củ', icon: '🥬', vat: 12, byWeight: true },
  { id: 15, name: 'Bánh mì', icon: '🥖', vat: 12 },
  { id: 16, name: 'Chó mèo', icon: '🐾', vat: 21 },
  { id: 17, name: 'Khác', icon: '📦', vat: 21 },
]

// Toàn bộ sản phẩm thật từ app cũ (~6.200 mặt hàng có giá)
export const products: Product[] = realProducts

// Tổng thu theo ngày (bảng kasa): celkovaCastka, bezhotovost, zisk, stornovano, sebou (Kč)
export type DailyCash = {
  date: string
  total: number // celkovaCastka — tổng thu
  cashless: number // bezhotovost — không tiền mặt (thẻ/CK)
  profit: number // zisk — lợi nhuận
  storno: number // stornovano — đã hủy
  togo: number // sebou — mang đi
  bills: number // số hóa đơn
}

export const dailyCash: DailyCash[] = [
  { date: '2026-05-30', total: 42_360, cashless: 17_800, profit: 9_240, storno: 480, togo: 6_800, bills: 184 },
  { date: '2026-05-29', total: 49_200, cashless: 20_400, profit: 12_100, storno: 0, togo: 8_200, bills: 210 },
  { date: '2026-05-28', total: 37_800, cashless: 14_800, profit: 8_600, storno: 240, togo: 5_800, bills: 167 },
  { date: '2026-05-27', total: 23_000, cashless: 8_200, profit: 5_280, storno: 120, togo: 3_600, bills: 121 },
  { date: '2026-05-26', total: 28_400, cashless: 11_200, profit: 6_360, storno: 0, togo: 4_400, bills: 138 },
  { date: '2026-05-25', total: 19_600, cashless: 6_600, profit: 4_280, storno: 0, togo: 3_000, bills: 104 },
  { date: '2026-05-24', total: 24_800, cashless: 9_400, profit: 5_620, storno: 180, togo: 3_900, bills: 129 },
]

// Tổng thu theo giờ trong ngày (Kč)
export const revenueByHour = [
  { hour: '6h', value: 1_600 },
  { hour: '8h', value: 4_200 },
  { hour: '10h', value: 3_200 },
  { hour: '12h', value: 10_800 },
  { hour: '14h', value: 4_600 },
  { hour: '16h', value: 3_800 },
  { hour: '18h', value: 13_600 },
  { hour: '20h', value: 15_800 },
  { hour: '22h', value: 6_400 },
]
