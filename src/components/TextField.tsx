import { useId, type ComponentProps, type ReactNode } from 'react'
import { Icon } from './Icon'

type Shared = { label: string; hint?: ReactNode; error?: string }
type Props = Shared &
  (({ multiline?: false } & ComponentProps<'input'>) | ({ multiline: true } & ComponentProps<'textarea'>))

export function TextField({ label, hint, error, ...rest }: Props) {
  const id = useId()
  const shared = {
    id,
    className: 'ds-input',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || hint ? `${id}-help` : undefined,
  }
  let control
  if (rest.multiline) {
    const { multiline: _, ...props } = rest
    control = <textarea {...props} {...shared} />
  } else {
    const { multiline: _, ...props } = rest
    control = <input type="text" autoComplete="off" {...props} {...shared} />
  }
  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={id}>{label}</label>
      {control}
      {error
        ? <p className="ds-error" id={`${id}-help`}><Icon name="error" small />{error}</p>
        : hint && <p className="ds-meta" id={`${id}-help`}>{hint}</p>}
    </div>
  )
}
