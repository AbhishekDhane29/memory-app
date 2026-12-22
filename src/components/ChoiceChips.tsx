import { useId } from 'react'

type Option = { value: string; label: string }
type Props = { legend: string; options: Option[]; value: string; onChange: (value: string) => void }

export function ChoiceChips({ legend, options, value, onChange }: Props) {
  const name = useId()
  return (
    <fieldset className="ds-field">
      <legend className="ds-label">{legend}</legend>
      <div className="ds-chips">
        {options.map((o) => (
          <label className="ds-chip" key={o.value}>
            <input type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
