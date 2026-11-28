import { createBrowserRouter } from 'react-router'
import BookPage from '@/pages/BookPage'
import LoginPage from '@/pages/LoginPage'
import NotFoundPage from '@/pages/NotFoundPage'
import SearchPage from '@/pages/SearchPage'
import ShelvesPage from '@/pages/ShelvesPage'
import StatsPage from '@/pages/StatsPage'
import AppLayout from './AppLayout'
import Playground from './Playground'

export const router = createBrowserRouter([
  {
    // Маршрут без path: только оборачивает детей в layout с сайдбаром
    Component: AppLayout,
    children: [
      { index: true, Component: ShelvesPage },
      { path: 'search', Component: SearchPage },
      { path: 'book/:id', Component: BookPage },
      { path: 'stats', Component: StatsPage },
    ],
  },
  // Вне layout: без сайдбара
  { path: '/login', Component: LoginPage },
  { path: '/playground', Component: Playground },
  { path: '*', Component: NotFoundPage },
])
