import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { IconButton } from './Button'

type Props = {
  title: string
  onClose: () => void
  children: ReactNode
  /** Quiet button first, primary last. */
  actions: ReactNode
}

/** Open for as long as it's rendered. Focus goes back to where it was on close. */
export function Dialog({ title, onClose, children, actions }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    // The browser would pick the Close button.
    dialog.querySelector<HTMLElement>('input:not([hidden]), textarea')?.focus()
    return () => dialog.close()
  }, [])
  return (
    <dialog className="ds-dialog" ref={ref} aria-labelledby={id} onClose={() => ref.current?.open || onClose()}>
      <div className="ds-dialog-head">
        <h2 className="ds-heading" id={id}>{title}</h2>
        <IconButton icon="close" label="Close" onClick={onClose} />
      </div>
      {children}
      <div className="ds-dialog-foot">{actions}</div>
    </dialog>
  )
}
