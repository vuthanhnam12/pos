// Thuế VAT (DPH) theo luật Séc — zákon č. 235/2004 Sb., o dani z přidané hodnoty.
// Hiệu lực từ 1/1/2024: chỉ còn MỘT mức giảm 12% (gộp 15%/10% cũ), mức cơ bản 21%, và 0%.

export const VAT_STANDARD = 21 // sazba základní
export const VAT_REDUCED = 12 // sazba snížená (1 mức duy nhất từ 2024)
export const VAT_ZERO = 0 // ví dụ: sách

export const VAT_RATES = [VAT_STANDARD, VAT_REDUCED, VAT_ZERO] as const

// Giá bán lẻ ở Séc là giá ĐÃ bao gồm VAT (cena s DPH). Vì vậy thuế được tách
// "từ trên xuống" (daň shora), KHÔNG cộng thêm lên giá niêm yết.
export const taxFromGross = (gross: number, rate: number): number =>
  gross - (gross * 100) / (100 + rate)

// Làm tròn tới koruna nguyên cho thanh toán tiền mặt (haléř đã bị bãi bỏ).
// Chênh lệch do làm tròn KHÔNG được tính vào cơ sở thuế VAT.
export const roundToCrown = (n: number): number => Math.round(n)

export type VatLine = { rate: number; base: number; tax: number; gross: number }

export type CartTotals = {
  gross: number // tổng khách trả đã gồm VAT (chưa làm tròn)
  roundedGross: number // làm tròn koruna cho tiền mặt
  rounding: number // chênh lệch làm tròn (ngoài cơ sở thuế)
  net: number // tổng cơ sở thuế (chưa VAT)
  tax: number // tổng tiền thuế
  byRate: VatLine[] // rekapitulace DPH theo từng mức (giảm dần)
}

export function computeTotals(lines: { price: number; vat: number; qty: number }[]): CartTotals {
  const grossByRate = new Map<number, number>()
  for (const l of lines) {
    grossByRate.set(l.vat, (grossByRate.get(l.vat) ?? 0) + l.price * l.qty)
  }

  const byRate: VatLine[] = [...grossByRate.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([rate, gross]) => {
      const tax = taxFromGross(gross, rate)
      return { rate, gross, tax, base: gross - tax }
    })

  const gross = byRate.reduce((s, r) => s + r.gross, 0)
  const tax = byRate.reduce((s, r) => s + r.tax, 0)
  const net = gross - tax
  const roundedGross = roundToCrown(gross)
  const rounding = roundedGross - gross

  return { gross, roundedGross, rounding, net, tax, byRate }
}
