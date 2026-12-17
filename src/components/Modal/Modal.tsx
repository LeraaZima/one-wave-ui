import { createPortal } from 'react-dom'
import { useEffect, useId, useRef } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import type { ModalProps } from './Modal.types'
import styles from './Modal.module.css'

const focusableSelector = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Modal({ open, onClose, title, description, children, footer, size = 'md', closeOnOverlayClick = true, closeOnEscape = true, showCloseButton = true, className }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const descriptionId = useId()
  const classes = [styles.dialog, styles[size], className ?? ''].filter(Boolean).join(' ')

  useEffect(() => {
    if (!open) return
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(focusableSelector)
      firstFocusable?.focus()
    }, 0)
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector)]
      if (focusable.length === 0) { event.preventDefault(); return }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus()
    }
  }, [closeOnEscape, onClose, open])

  if (!open || typeof document === 'undefined') return null
  const handleOverlayKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => { if (event.key === 'Enter' || event.key === ' ') onClose() }
  return createPortal(
    <div className={styles.overlay} role="presentation" onMouseDown={(event) => { if (closeOnOverlayClick && event.target === event.currentTarget) onClose() }} onKeyDown={handleOverlayKeyDown}>
      <div ref={dialogRef} className={classes} role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby={title ? titleId : undefined} aria-describedby={description ? descriptionId : undefined}>
        <div className={styles.header}>
          <div>{title && <h2 className={styles.title} id={titleId}>{title}</h2>}{description && <p className={styles.description} id={descriptionId}>{description}</p>}</div>
          {showCloseButton && <button className={styles.close} type="button" onClick={onClose} aria-label="Закрыть">×</button>}
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
