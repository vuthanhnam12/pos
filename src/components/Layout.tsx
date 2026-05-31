import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  ShoppingCart,
  Package,
  Coins,
  Settings,
  Search,
  Bell,
  ChevronLeft,
  Menu,
  Store,
} from 'lucide-react'
import { cn } from '../lib/format'
import { useT } from '../lib/i18n'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'

type NavItem = { to: string; label: string; icon: typeof Package; badge?: string }

const nav: NavItem[] = [
  { to: '/pos', label: 'Bán hàng', icon: ShoppingCart, badge: 'POS' },
  { to: '/goods', label: 'Hàng hóa', icon: Package, badge: 'Ctrl+Z' },
  { to: '/revenue', label: 'Liệt kê tổng thu', icon: Coins },
  { to: '/settings', label: 'Cài đặt', icon: Settings },
]

const titles: Record<string, string> = {
  '/pos': 'Bán hàng',
  '/goods': 'Hàng hóa',
  '/revenue': 'Liệt kê tổng thu',
  '/settings': 'Cài đặt',
}

function SideLink({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const Icon = item.icon
  const { t } = useT()
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
          isActive ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-300 hover:bg-white/5 hover:text-white'
        )
      }
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span className="truncate">{t(item.label)}</span>}
      {!collapsed && item.badge && (
        <span className="ml-auto rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide">
          {item.badge}
        </span>
      )}
    </NavLink>
  )
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useT()
  const pageTitle = t(titles[location.pathname] ?? 'VinaSoft')

  // Phím tắt toàn cục theo app cũ: Ctrl+Z → Hàng hóa
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault()
        navigate('/goods')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside
        className={cn(
          'flex flex-col bg-slate-900 text-white transition-all duration-300',
          collapsed ? 'w-[76px]' : 'w-64'
        )}
      >
        <div className="flex h-16 items-center gap-3 px-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500 text-white shadow-lg">
            <Store className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <p className="text-base font-bold">
                Vina<span className="text-brand-400">Soft</span>
              </p>
              <p className="text-[11px] text-slate-400">{t('Quản lý tạp hóa')}</p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {nav.map((it) => (
            <SideLink key={it.to} item={it} collapsed={collapsed} />
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            {collapsed ? <Menu className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            {!collapsed && <span>{t('Thu gọn')}</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-6 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-lg font-bold text-slate-900 lg:hidden dark:text-slate-100">{pageTitle}</h2>
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="input pl-10" placeholder={t('Tìm hàng hóa, mã vạch, hóa đơn…')} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 sm:flex dark:bg-slate-700 dark:text-slate-300">
              <Store className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              {t('Tạp hóa VinaSoft')}
            </div>
            <ThemeToggle />
            <LanguageSwitcher />
            <button className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-800" />
            </button>
            <div className="flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-3 hover:bg-slate-100 dark:hover:bg-slate-700">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                HT
              </div>
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t('Thu ngân')}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{t('Ca hôm nay')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-hidden">
          {location.pathname === '/pos' ? (
            <div key={location.pathname} className="h-full animate-fade-in">
              <Outlet />
            </div>
          ) : (
            <div className="h-full overflow-y-auto">
              <div className="mx-auto max-w-[1400px] p-6">
                <div key={location.pathname} className="animate-fade-in">
                  <Outlet />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
