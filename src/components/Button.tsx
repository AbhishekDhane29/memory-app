import type { ComponentProps } from 'react'
import { Icon } from './Icon'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'primary' | 'quiet' | 'danger'
  small?: boolean
  icon?: string
}

export function Button({ variant = 'default', small, icon, children, ...rest }: Props) {
  const cls = ['ds-btn', variant !== 'default' && `is-${variant}`, small && 'is-small'].filter(Boolean).join(' ')
  return (
    <button type="button" className={cls} {...rest}>
      {icon && <Icon name={icon} small={small} />}
      {children}
    </button>
  )
}

export function IconButton({ icon, label, ...rest }: { icon: string; label: string } & ComponentProps<'button'>) {
  return <button type="button" className="ds-btn is-icon" aria-label={label} {...rest}><Icon name={icon} /></button>
}
