import { useState } from 'react'
import { Store, Printer, Percent, Database, Languages, Palette, Sun, Moon, ChevronRight, Check } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { cn } from '../lib/format'
import { useT, LANGS } from '../lib/i18n'
import { useTheme, type Theme } from '../lib/theme'
import { shop } from '../lib/shop'

const sections = [
  { id: 'shop', label: 'Thông tin cửa hàng', icon: Store, desc: 'Tên, địa chỉ, logo, chi nhánh' },
  { id: 'printer', label: 'Máy in & hóa đơn', icon: Printer, desc: 'Khổ giấy, mẫu hóa đơn, máy in bếp' },
  { id: 'tax', label: 'Thuế & giá', icon: Percent, desc: 'VAT, làm tròn, bảng giá' },
  { id: 'appearance', label: 'Giao diện', icon: Palette, desc: 'Chọn nền sáng hoặc tối' },
  { id: 'lang', label: 'Ngôn ngữ', icon: Languages, desc: 'Chọn ngôn ngữ hiển thị của phần mềm' },
  { id: 'backup', label: 'Sao lưu dữ liệu', icon: Database, desc: 'Sao lưu tự động, khôi phục' },
]

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn('relative h-6 w-11 rounded-full transition', on ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-600')}
    >
      <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', on ? 'left-[22px]' : 'left-0.5')} />
    </button>
  )
}

export default function Settings() {
  const { t, lang, setLang } = useT()
  const { theme, setTheme } = useTheme()
  const [active, setActive] = useState('shop')
  const [vat, setVat] = useState(true)
  const [autoBackup, setAutoBackup] = useState(true)

  return (
    <div className="space-y-6">
      <PageHeader title={t('Cài đặt')} subtitle={t('Cấu hình cửa hàng, máy in, thuế và sao lưu')} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Nav */}
        <div className="card h-fit overflow-hidden p-2 lg:col-span-1">
          {sections.map((s) => {
            const Icon = s.icon
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition',
                  active === s.id ? 'bg-brand-50 dark:bg-brand-500/15' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
                )}
              >
                <span className={cn('grid h-10 w-10 place-items-center rounded-xl', active === s.id ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300')}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn('text-sm font-semibold', active === s.id ? 'text-brand-700 dark:text-brand-300' : 'text-slate-800 dark:text-slate-100')}>{t(s.label)}</p>
                  <p className="truncate text-xs text-slate-400 dark:text-slate-500">{t(s.desc)}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-300 dark:text-slate-600" />
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div className="card p-6 lg:col-span-2">
          {active === 'shop' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Thông tin cửa hàng')}</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label={t('Tên cửa hàng')} value={shop.name} />
                <Field label={t('Số điện thoại')} value={shop.phone} />
                <Field label="IČO" value={shop.ico} />
                <Field label="DIČ" value={shop.dic} />
              </div>
              <Field label={t('Địa chỉ')} value={shop.address} full />
            </div>
          )}

          {active === 'tax' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Thuế & giá')}</h3>
              <Row label={t('Giá đã gồm VAT')} desc={t('Giá niêm yết đã bao gồm thuế (21% / 12%)')}>
                <Toggle on={vat} onClick={() => setVat((v) => !v)} />
              </Row>
              <Row label={t('Làm tròn tiền mặt')} desc={t('Làm tròn về koruna nguyên (haléř đã bãi bỏ)')}>
                <Toggle on={true} onClick={() => {}} />
              </Row>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label={t('Thuế suất cơ bản (%)')} value="21" />
                <Field label={t('Thuế suất giảm (%)')} value="12" />
              </div>
            </div>
          )}

          {active === 'appearance' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Giao diện')}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t('Chọn nền sáng hoặc tối')}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {([
                  { value: 'light' as Theme, label: t('Sáng'), icon: Sun },
                  { value: 'dark' as Theme, label: t('Tối'), icon: Moon },
                ]).map((opt) => {
                  const Icon = opt.icon
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setTheme(opt.value)}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border p-4 text-left transition',
                        theme === opt.value
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15'
                          : 'border-slate-200 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700/50'
                      )}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{opt.label}</p>
                      </div>
                      {theme === opt.value && <Check className="h-5 w-5 text-brand-600 dark:text-brand-400" />}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {active === 'lang' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Ngôn ngữ')}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t('Chọn ngôn ngữ hiển thị của phần mềm')}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-4 text-left transition',
                      lang === l.code ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700/50'
                    )}
                  >
                    <span className="text-3xl leading-none">{l.flag}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">{t(l.label)}</p>
                      <p className="text-xs uppercase text-slate-400 dark:text-slate-500">{l.code}</p>
                    </div>
                    {lang === l.code && <Check className="h-5 w-5 text-brand-600 dark:text-brand-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active === 'backup' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{t('Sao lưu dữ liệu')}</h3>
              <Row label={t('Sao lưu tự động')} desc={t('Hằng ngày lúc 23:00')}>
                <Toggle on={autoBackup} onClick={() => setAutoBackup((v) => !v)} />
              </Row>
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/50 dark:text-slate-300">
                {t('Lần sao lưu gần nhất:')} <b>30/05/2026 23:00</b> · {t('Dung lượng')} 24,8 MB
              </div>
              <div className="flex gap-2">
                <button className="btn-primary">{t('Sao lưu ngay')}</button>
                <button className="btn-outline">{t('Khôi phục từ file')}</button>
              </div>
            </div>
          )}

          {active === 'printer' && (
            <div className="grid place-items-center py-12 text-center text-sm text-slate-400 dark:text-slate-500">
              <div>
                <p className="text-base font-semibold text-slate-600 dark:text-slate-300">{t('Máy in & hóa đơn')}</p>
                <p className="mt-1">{t('Phần cấu hình chi tiết sẽ hoàn thiện ở bước tiếp theo.')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</label>
      <input defaultValue={value} className="input" />
    </div>
  )
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-600">
      <div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
      {children}
    </div>
  )
}
