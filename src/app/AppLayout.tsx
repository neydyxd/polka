import { Link, NavLink, Outlet } from 'react-router'
import Icon, { type IconName } from '@/shared/components/Icon/Icon'
import Logo from '@/shared/components/Logo/Logo'
import { cn } from '@/shared/lib/cn'
import styles from './AppLayout.module.scss'

const NAV_ITEMS: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Мои полки', icon: 'shelf' },
  { to: '/search', label: 'Поиск', icon: 'search' },
  { to: '/stats', label: 'Статистика', icon: 'chart' },
]

// Десктоп: сайдбар слева. Мобилка (<768px): логотип сверху, меню внизу.
// ponytail: блок пользователя внизу сайдбара появится вместе с авторизацией
const AppLayout = () => (
  <div className={styles.app}>
    <aside className={styles.side}>
      <Link to="/" className={styles.logoLink}>
        <Logo className={styles.logo} />
      </Link>
      <nav className={styles.nav} aria-label="Основное меню">
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            // end: «Мои полки» активна только на "/", а не на любом пути
            end={to === '/'}
            className={({ isActive }) =>
              cn(styles.link, isActive && styles.active)
            }
          >
            <Icon name={icon} className={styles.icon} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
    <main className={styles.main}>
      <Outlet />
    </main>
  </div>
)

export default AppLayout
