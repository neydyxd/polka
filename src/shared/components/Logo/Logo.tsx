import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/cn'
import styles from './Logo.module.scss'

// Знак (три корешка на полке) и надпись «Полка». Размер задаёт font-size.
const Logo = ({ className, ...rest }: ComponentProps<'span'>) => (
  <span className={cn(styles.logo, className)} {...rest}>
    <span className={styles.mark} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
    Полка
  </span>
)

export default Logo
