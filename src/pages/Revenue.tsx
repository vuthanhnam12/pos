import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Coins, Banknote, CreditCard, TrendingUp, Download, Printer } from 'lucide-react'
import { PageHeader, StatCard } from '../components/ui'
import { formatMoney, formatShortMoney, formatDate, formatNumber } from '../lib/format'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { dailyCash, revenueByHour } from '../lib/mock'

export default function Revenue() {
  const { t } = useT()
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const gridStroke = dark ? '#334155' : '#e2e8f0'
  const tooltipStyle = dark
    ? { borderRadius: 12, border: '1px solid #334155', fontSize: 13, background: '#1e293b', color: '#e2e8f0' }
    : { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }
  const cursorFill = dark ? 'rgba(148,163,184,0.12)' : '#f1f5f9'
  const total = dailyCash.reduce((s, d) => s + d.total, 0)
  const cashless = dailyCash.reduce((s, d) => s + d.cashless, 0)
  const cash = total - cashless
  const profit = dailyCash.reduce((s, d) => s + d.profit, 0)
  const bills = dailyCash.reduce((s, d) => s + d.bills, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('Liệt kê tổng thu')}
        subtitle={t('Tổng kết két theo ngày · 7 ngày gần nhất')}
        actions={
          <>
            <button className="btn-outline">
              <Printer className="h-4 w-4" /> {t('In tổng kết')}
            </button>
            <button className="btn-primary">
              <Download className="h-4 w-4" /> {t('Xuất Excel')}
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('Tổng thu (7 ngày)')} value={formatMoney(total)} tone="brand" icon={<Coins className="h-5 w-5" />} />
        <StatCard label={t('Tiền mặt')} value={formatMoney(cash)} tone="green" icon={<Banknote className="h-5 w-5" />} />
        <StatCard label={t('Không tiền mặt')} value={formatMoney(cashless)} tone="sky" icon={<CreditCard className="h-5 w-5" />} />
        <StatCard label={t('Lợi nhuận')} value={formatMoney(profit)} tone="violet" icon={<TrendingUp className="h-5 w-5" />} />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Tổng thu theo giờ — hôm nay')}</h3>
          <span className="text-sm text-slate-500 dark:text-slate-400">{t('Giờ cao điểm: 20h')}</span>
        </div>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByHour} margin={{ left: -8, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tickFormatter={(v) => formatShortMoney(v)} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={44} />
              <Tooltip
                formatter={(v) => [formatMoney(Number(v)), t('Tổng thu')]}
                contentStyle={tooltipStyle}
                cursor={{ fill: cursorFill }}
              />
              <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 p-4 dark:border-slate-700">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Tổng kết két theo ngày')}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 font-semibold">{t('Ngày')}</th>
                <th className="px-4 py-3 text-center font-semibold">{t('Số HĐ')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Mang đi')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Đã hủy')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Không tiền mặt')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t('Lợi nhuận')}</th>
                <th className="px-5 py-3 text-right font-semibold">{t('Tổng thu')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {dailyCash.map((d) => (
                <tr key={d.date} className="hover:bg-slate-50 dark:hover:bg-slate-700/40">
                  <td className="px-5 py-3 font-semibold text-slate-800 dark:text-slate-100">{formatDate(d.date)}</td>
                  <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-300">{formatNumber(d.bills)}</td>
                  <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-300">{formatMoney(d.togo)}</td>
                  <td className="px-4 py-3 text-right text-rose-500 dark:text-rose-400">{d.storno ? formatMoney(d.storno) : '—'}</td>
                  <td className="px-4 py-3 text-right text-slate-600 dark:text-slate-300">{formatMoney(d.cashless)}</td>
                  <td className="px-4 py-3 text-right font-medium text-violet-600 dark:text-violet-400">{formatMoney(d.profit)}</td>
                  <td className="px-5 py-3 text-right font-bold text-brand-700 dark:text-brand-400">{formatMoney(d.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-200 bg-slate-50 font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-900/50 dark:text-slate-100">
                <td className="px-5 py-3">{t('Tổng cộng')}</td>
                <td className="px-4 py-3 text-center">{formatNumber(bills)}</td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-right">{formatMoney(cashless)}</td>
                <td className="px-4 py-3 text-right text-violet-700 dark:text-violet-400">{formatMoney(profit)}</td>
                <td className="px-5 py-3 text-right text-brand-700 dark:text-brand-400">{formatMoney(total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
