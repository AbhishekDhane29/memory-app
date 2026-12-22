const files = import.meta.glob<string>('../../ds0-1/assets/icons/*.svg', {
  query: '?raw', import: 'default', eager: true,
})
const paths = Object.fromEntries(
  Object.entries(files).map(([file, svg]) => [file.split('/').pop()!.replace('.svg', ''), / d="([^"]+)"/.exec(svg)?.[1]]),
)

type Props = { name: string; small?: boolean; className?: string }

/** Material Symbols Rounded. Add new ones to ds0-1/assets/icons. */
export function Icon({ name, small, className = small ? 'ds-icon is-small' : 'ds-icon' }: Props) {
  const d = paths[name]
  if (!d) throw new Error(`No icon called "${name}" in ds0-1/assets/icons`)
  return <svg className={className} viewBox="0 -960 960 960" aria-hidden="true"><path d={d} /></svg>
}
