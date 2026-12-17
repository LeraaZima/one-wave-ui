import { useId, useState } from 'react'
import type { AccordionProps } from './Accordion.types'
import styles from './Accordion.module.css'

export function Accordion({ title, children, open, defaultOpen = false, onOpenChange, disabled = false, icon, variant = 'default', className }: AccordionProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const isOpen = open ?? uncontrolledOpen
  const contentId = useId()
  const classes = [styles.accordion, styles[variant], className ?? ''].filter(Boolean).join(' ')
  const toggle = () => {
    if (disabled) return
    const next = !isOpen
    if (open === undefined) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <section className={classes}>
      <button type="button" className={styles.trigger} onClick={toggle} disabled={disabled} aria-expanded={isOpen} aria-controls={contentId}>
        <span>{title}</span><span className={`${styles.chevron} ${isOpen ? styles.rotated : ''}`} aria-hidden="true">{icon ?? '⌄'}</span>
      </button>
      <div id={contentId} className={`${styles.content} ${isOpen ? styles.contentOpen : ''}`} hidden={!isOpen} role="region">
        <div className={styles.contentInner}>{children}</div>
      </div>
    </section>
  )
}
