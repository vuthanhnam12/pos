import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../lib/theme'
import { useT } from '../lib/i18n'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useT()
  const dark = theme === 'dark'
  return (
    <button
      onClick={toggle}
      title={dark ? t('Chế độ sáng') : t('Chế độ tối')}
      aria-label={dark ? t('Chế độ sáng') : t('Chế độ tối')}
      className="grid h-10 w-10 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
