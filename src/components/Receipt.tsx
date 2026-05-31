import { Printer, Check, X } from 'lucide-react'
import { formatMoney, formatDate, formatTime } from '../lib/format'
import { useT } from '../lib/i18n'
import { shop, vatLetter } from '../lib/shop'
import type { CartLine } from '../lib/mock'
import type { CartTotals } from '../lib/vat'

export type PayMethod = 'cash' | 'card'

const methodLabel: Record<PayMethod, string> = {
  cash: 'Tiền mặt',
  card: 'Thẻ',
}

export default function Receipt({
  lines,
  totals,
  method,
  receiptNo,
  datetime,
  onClose,
  onFinish,
}: {
  lines: CartLine[]
  totals: CartTotals
  method: PayMethod
  receiptNo: string
  datetime: Date
  onClose: () => void
  onFinish: () => void
}) {
  const { t } = useT()

  // Làm tròn chỉ áp dụng cho tiền mặt; thẻ/QR tính chính xác.
  const cash = method === 'cash'
  const payable = cash ? totals.roundedGross : totals.gross
  const showRounding = cash && totals.rounding !== 0

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onMouseDown={onClose}
    >
      <div
        className="flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-800"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Thanh tiêu đề (không in) */}
        <div className="no-print flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
          <p className="font-semibold text-slate-800 dark:text-slate-100">{t('Hóa đơn')}</p>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Phần hóa đơn — vùng được in (luôn nền trắng như tờ giấy) */}
        <div className="overflow-y-auto bg-slate-100 p-5 dark:bg-slate-900">
          <div className="receipt-print mx-auto max-w-[80mm] rounded-lg bg-white px-4 py-5 font-mono text-[13px] leading-relaxed text-slate-900 shadow-sm">
            {/* Header cửa hàng */}
            <div className="text-center">
              <p className="text-base font-bold">{shop.name}</p>
              <p>{shop.address}</p>
              <p>
                IČO: {shop.ico} · DIČ: {shop.dic}
              </p>
              <p>{shop.phone}</p>
            </div>

            <Sep />

            {/* Thông tin chứng từ */}
            <Line l={t('Số hóa đơn')} r={receiptNo} />
            <Line l={t('Ngày')} r={`${formatDate(datetime)} ${formatTime(datetime)}`} />
            <Line l={t('Thu ngân')} r="HT" />

            <Sep />

            {/* Danh sách hàng hóa */}
            {lines.map((l) => {
              const lineGross = l.product.price * l.qty
              return (
                <div key={l.product.id} className="mb-1">
                  <p className="truncate">{l.product.name}</p>
                  <div className="flex justify-between">
                    <span className="text-slate-600">
                      {l.qty} {l.product.unit} × {formatMoney(l.product.price)}
                      <sup className="ml-0.5">{vatLetter(l.product.vat)}</sup>
                    </span>
                    <span>{formatMoney(lineGross)}</span>
                  </div>
                </div>
              )
            })}

            <Sep />

            {/* Bảng kê DPH theo từng mức */}
            <p className="mb-1 font-semibold">{t('Bảng kê thuế VAT')}</p>
            <div className="flex justify-between text-[11px] uppercase text-slate-500">
              <span className="w-16">{t('Mức')}</span>
              <span className="flex-1 text-right">{t('Cơ sở thuế')}</span>
              <span className="flex-1 text-right">{t('Thuế')}</span>
            </div>
            {totals.byRate.map((r) => (
              <div key={r.rate} className="flex justify-between">
                <span className="w-16">
                  {vatLetter(r.rate)} {r.rate}%
                </span>
                <span className="flex-1 text-right">{formatMoney(r.base)}</span>
                <span className="flex-1 text-right">{formatMoney(r.tax)}</span>
              </div>
            ))}
            <div className="mt-0.5 flex justify-between border-t border-slate-300 pt-0.5 font-semibold">
              <span className="w-16">{t('Tổng cộng')}</span>
              <span className="flex-1 text-right">{formatMoney(totals.net)}</span>
              <span className="flex-1 text-right">{formatMoney(totals.tax)}</span>
            </div>

            <Sep />

            {/* Tổng tiền */}
            <Line l={t('Tổng cộng')} r={formatMoney(totals.gross)} />
            {showRounding && (
              <Line
                l={t('Làm tròn')}
                r={`${totals.rounding > 0 ? '+' : '−'} ${formatMoney(Math.abs(totals.rounding))}`}
              />
            )}
            <div className="mt-1 flex justify-between border-t-2 border-slate-800 pt-1 text-base font-bold">
              <span>{t('Khách phải trả')}</span>
              <span>{formatMoney(payable)}</span>
            </div>
            <Line l={t('Phương thức thanh toán')} r={t(methodLabel[method])} />

            <Sep />

            <p className="text-center">{t('Cảm ơn quý khách!')}</p>
            <p className="mt-1 text-center text-[11px] text-slate-500">{t('Hóa đơn thuế đơn giản (≤ 10 000 Kč).')}</p>
          </div>
        </div>

        {/* Hành động (không in) */}
        <div className="no-print flex gap-2 border-t border-slate-200 p-4 dark:border-slate-700">
          <button onClick={() => window.print()} className="btn-outline flex-1">
            <Printer className="h-4 w-4" /> {t('In')}
          </button>
          <button onClick={onFinish} className="btn-primary flex-1">
            <Check className="h-4 w-4" /> {t('Hoàn tất')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Sep() {
  return <div className="my-2 border-t border-dashed border-slate-300" />
}

function Line({ l, r }: { l: string; r: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-600">{l}</span>
      <span>{r}</span>
    </div>
  )
}
