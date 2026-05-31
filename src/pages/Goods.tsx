import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Star, Pencil, MoreVertical, Keyboard, ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader, Badge } from '../components/ui'
import { cn, formatMoney, formatNumber } from '../lib/format'
import { useT } from '../lib/i18n'
import { categories, products } from '../lib/mock'

const PAGE_SIZE = 40

export default function Goods() {
  const { t } = useT()
  const [activeCat, setActiveCat] = useState(1)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return products.filter(
      (p) =>
        (activeCat === 1 || p.categoryId === activeCat) &&
        (p.name.toLowerCase().includes(q) || (p.name2 ?? '').toLowerCase().includes(q) || p.barcode.includes(q))
    )
  }, [activeCat, query])

  // Quay về trang 1 mỗi khi đổi bộ lọc
  useEffect(() => setPage(1), [activeCat, query])

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageRows = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const from = rows.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const to = Math.min(safePage * PAGE_SIZE, rows.length)

  const catName = (id: number) => categories.find((c) => c.id === id)?.name ?? '—'

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('Hàng hóa')}
        subtitle={`${formatNumber(products.length)} ${t('mặt hàng')} · ${categories.length - 1} ${t('danh mục')}`}
        actions={
          <>
            <span className="hidden items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-2 text-xs font-semibold text-slate-500 sm:flex dark:bg-slate-700 dark:text-slate-300">
              <Keyboard className="h-3.5 w-3.5" /> Ctrl+Z
            </span>
            <button className="btn-primary">
              <Plus className="h-4 w-4" /> {t('Thêm hàng hóa')}
            </button>
          </>
        }
      />

      {/* Toolbar */}
      <div className="card p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input pl-10"
              placeholder={t('Tìm theo tên hoặc mã vạch…')}
            />
          </div>
          <div className="flex flex-1 gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className={cn(
                  'shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold transition',
                  activeCat === c.id ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                )}
              >
                {c.icon} {t(c.name)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 font-semibold">{t('Hàng hóa')}</th>
                <th className="px-4 py-3 font-semibold">{t('Danh mục')}</th>
                <th className="px-4 py-3 font-semibold">{t('ĐVT')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Giá lẻ')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Giá sỉ')}</th>
                <th className="px-4 py-3 text-center font-semibold">{t('Thuế VAT')}</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {pageRows.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl dark:bg-slate-700">
                        {p.emoji}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
                          {p.favorite && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                          {p.name}
                        </p>
                        <p className="truncate text-xs text-slate-400 dark:text-slate-500">
                          {p.barcode}
                          {p.name2 ? ` · ${p.name2}` : ''}
                          {p.origin ? ` · ${p.origin}` : ''}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{t(catName(p.categoryId))}</td>
                  <td className="px-4 py-3">
                    <span className="text-slate-600 dark:text-slate-300">{p.unit}</span>
                    {p.byWeight && <span className="ml-1.5 chip bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">{t('cân')}</span>}
                    {p.bottleDeposit ? (
                      <span className="ml-1.5 chip bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">{t('cọc')} {formatMoney(p.bottleDeposit)}</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-800 dark:text-slate-100">{formatMoney(p.price)}</td>
                  <td className="px-4 py-3 text-right text-slate-500 dark:text-slate-400">
                    {p.priceWholesale ? formatMoney(p.priceWholesale) : '—'}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge tone={p.vat >= 21 ? 'rose' : p.vat >= 10 ? 'amber' : 'slate'}>{p.vat}%</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-brand-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-brand-400">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 dark:text-slate-500 dark:hover:bg-slate-700">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="py-12 text-center text-sm text-slate-400 dark:text-slate-500">{t('Không tìm thấy hàng hóa.')}</p>}
        </div>

        {/* Phân trang */}
        {rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t('Hiển thị')} <b className="text-slate-700 dark:text-slate-200">{from}–{to}</b> {t('trong')}{' '}
              <b className="text-slate-700 dark:text-slate-200">{formatNumber(rows.length)}</b> {t('mặt hàng')}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                className="btn-outline px-3 py-1.5 text-sm"
              >
                <ChevronLeft className="h-4 w-4" /> {t('Trước')}
              </button>
              <span className="px-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t('Trang')} {safePage}/{totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                className="btn-outline px-3 py-1.5 text-sm"
              >
                {t('Sau')} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
