import { NavLink, Outlet } from 'react-router'

const AppLayout = () => {
  return (
    <div>
      <nav>
        {/* end: активна только на "/", а не на любом пути, начинающемся с "/" */}
        <NavLink to="/" end>
          Мои полки
        </NavLink>
        <NavLink to="/search">Поиск</NavLink>
        <NavLink to="/stats">Статистика</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
