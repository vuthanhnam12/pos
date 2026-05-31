import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Banknote,
  CreditCard,
  ScanLine,
  User,
  ShoppingBag,
} from 'lucide-react'
import { cn, formatMoney } from '../lib/format'
import { useT } from '../lib/i18n'
import { categories, products, type Product, type CartLine } from '../lib/mock'
import { computeTotals } from '../lib/vat'
import { nextReceiptNo } from '../lib/shop'
import Receipt, { type PayMethod } from '../components/Receipt'

export default function POS() {
  const { t } = useT()
  const [activeCat, setActiveCat] = useState(1)
  const [query, setQuery] = useState('')
  const [method, setMethod] = useState<PayMethod>('cash')
  const [receipt, setReceipt] = useState<{ no: string; datetime: Date } | null>(null)
  const [cart, setCart] = useState<CartLine[]>([
    { product: products[10], qty: 5 },
    { product: products[0], qty: 2 },
    { product: products[14], qty: 4 },
  ])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return products.filter(
      (p) =>
        (activeCat === 1 || p.categoryId === activeCat) &&
        (p.name.toLowerCase().includes(q) || p.barcode.includes(q))
    )
  }, [activeCat, query])

  const MAX_GRID = 60
  const shown = filtered.slice(0, MAX_GRID)

  const add = (p: Product) =>
    setCart((c) => {
      const ex = c.find((l) => l.product.id === p.id)
      if (ex) return c.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + 1 } : l))
      return [...c, { product: p, qty: 1 }]
    })

  const setQty = (id: number, d: number) =>
    setCart((c) =>
      c.flatMap((l) => {
        if (l.product.id !== id) return [l]
        const qty = l.qty + d
        return qty <= 0 ? [] : [{ ...l, qty }]
      })
    )

  const removeLine = (id: number) => setCart((c) => c.filter((l) => l.product.id !== id))

  // Giá niêm yết đã gồm VAT → tách thuế từ trên xuống, làm tròn tiền mặt về koruna nguyên.
  const totals = computeTotals(cart.map((l) => ({ price: l.product.price, vat: l.product.vat, qty: l.qty })))
  const itemCount = cart.reduce((s, l) => s + l.qty, 0)
  // Làm tròn chỉ cho tiền mặt; thẻ/QR tính chính xác.
  const headlineTotal = method === 'cash' ? totals.roundedGross : totals.gross
  const showRounding = method === 'cash' && totals.rounding !== 0

  return (
    <div className="flex h-full">
      {/* Left: products */}
      <div className="flex min-w-0 flex-1 flex-col bg-slate-50 dark:bg-slate-900">
        {/* Search + scan */}
        <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-800">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input pl-10"
              placeholder={t('Tìm hàng hóa hoặc quét mã vạch…')}
              autoFocus
            />
          </div>
          <button className="btn-outline shrink-0">
            <ScanLine className="h-4 w-4" /> {t('Quét mã')}
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-800">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition',
                activeCat === c.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
              )}
            >
              <span>{c.icon}</span>
              {t(c.name)}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {shown.map((p) => (
              <button
                key={p.id}
                onClick={() => add(p)}
                className="card group flex flex-col p-3 text-left transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md dark:hover:border-brand-500"
              >
                <div className="mb-2 grid aspect-square w-full place-items-center rounded-xl bg-slate-100 text-4xl dark:bg-slate-700">
                  {p.emoji}
                </div>
                <p className="line-clamp-2 text-sm font-semibold text-slate-800 dark:text-slate-100">{p.name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-brand-700 dark:text-brand-400">{formatMoney(p.price)}</span>
                  {p.byWeight && <span className="chip bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">cân</span>}
                </div>
                <span className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">{p.unit}</span>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-16 text-center text-sm text-slate-400 dark:text-slate-500">{t('Không tìm thấy hàng hóa phù hợp.')}</p>
          )}
          {filtered.length > MAX_GRID && (
            <p className="py-6 text-center text-sm text-slate-400 dark:text-slate-500">
              {t('Hiển thị')} {MAX_GRID} / {filtered.length.toLocaleString('cs-CZ')} {t('mặt hàng')} —{' '}
              {t('gõ tìm kiếm hoặc quét mã vạch để thu hẹp.')}
            </p>
          )}
        </div>
      </div>

      {/* Right: cart */}
      <aside className="flex w-[380px] shrink-0 flex-col border-l border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
        {/* Header + customer */}
        <div className="flex items-center gap-2 border-b border-slate-100 p-4 dark:border-slate-700">
          <div className="flex-1">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">{t('Đơn hàng')}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('Hóa đơn')} #HD-2049</p>
          </div>
          <button className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600">
            <User className="h-4 w-4 text-brand-600 dark:text-brand-400" /> {t('Khách lẻ')}
          </button>
        </div>

        {/* Lines header */}
        <div className="flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          <span>{itemCount} {t('sản phẩm')}</span>
          {cart.length > 0 && (
            <button onClick={() => setCart([])} className="flex items-center gap-1 text-rose-500 hover:underline">
              <Trash2 className="h-3.5 w-3.5" /> {t('Xóa hết')}
            </button>
          )}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-4">
          {cart.length === 0 && (
            <div className="grid h-full place-items-center text-center text-sm text-slate-400 dark:text-slate-500">
              <div>
                <ShoppingBag className="mx-auto mb-2 h-10 w-10 text-slate-300 dark:text-slate-600" />
                {t('Chưa có sản phẩm nào.')}
                <br />
                {t('Quét mã hoặc chạm vào hàng hóa để thêm.')}
              </div>
            </div>
          )}
          {cart.map((l) => (
            <div key={l.product.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-700/50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-xl dark:bg-slate-800">
                {l.product.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{l.product.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatMoney(l.product.price)} / {l.product.unit}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setQty(l.product.id, -1)}
                  className="grid h-7 w-7 place-items-center rounded-lg bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600 dark:hover:bg-slate-700"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center text-sm font-bold dark:text-slate-100">{l.qty}</span>
                <button
                  onClick={() => setQty(l.product.id, 1)}
                  className="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-white hover:bg-brand-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => removeLine(l.product.id)}
                  className="grid h-7 w-7 place-items-center rounded-lg text-slate-300 hover:bg-rose-50 hover:text-rose-500 dark:text-slate-500 dark:hover:bg-rose-500/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-700">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>{t('Tạm tính (chưa thuế)')}</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{formatMoney(totals.net)}</span>
            </div>
            {/* Rekapitulace DPH — tách thuế theo từng mức */}
            {totals.byRate
              .filter((r) => r.tax > 0)
              .map((r) => (
                <div key={r.rate} className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>
                    {t('Thuế VAT')} {r.rate}%
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{formatMoney(r.tax)}</span>
                </div>
              ))}
            {showRounding && (
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>{t('Làm tròn')}</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {totals.rounding > 0 ? '+' : '−'} {formatMoney(Math.abs(totals.rounding))}
                </span>
              </div>
            )}
            <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-slate-200 pt-2.5 dark:border-slate-600">
              <span className="font-bold text-slate-800 dark:text-slate-100">{t('Khách phải trả')}</span>
              <span className="text-2xl font-extrabold text-brand-700 dark:text-brand-400">{formatMoney(headlineTotal)}</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setMethod('cash')}
              className={cn('btn-outline flex-col py-2.5 text-xs', method === 'cash' && 'border-brand-500 ring-2 ring-brand-500/30')}
            >
              <Banknote className="h-5 w-5 text-emerald-600" /> {t('Tiền mặt')}
            </button>
            <button
              onClick={() => setMethod('card')}
              className={cn('btn-outline flex-col py-2.5 text-xs', method === 'card' && 'border-brand-500 ring-2 ring-brand-500/30')}
            >
              <CreditCard className="h-5 w-5 text-violet-600" /> {t('Thẻ')}
            </button>
          </div>

          <button
            disabled={cart.length === 0}
            onClick={() => setReceipt({ no: nextReceiptNo(), datetime: new Date() })}
            className="btn-primary mt-2.5 w-full py-3.5 text-base"
          >
            {t('Thanh toán')} · {formatMoney(headlineTotal)}
          </button>
        </div>
      </aside>

      {receipt && (
        <Receipt
          lines={cart}
          totals={totals}
          method={method}
          receiptNo={receipt.no}
          datetime={receipt.datetime}
          onClose={() => setReceipt(null)}
          onFinish={() => {
            setCart([])
            setReceipt(null)
          }}
        />
      )}
    </div>
  )
}
