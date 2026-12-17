import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react'
import type { CheckboxProps } from './Checkbox.types'
import styles from './Checkbox.module.css'

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, error, size = 'md', id, className, indeterminate = false, ...props },
  forwardedRef,
) {
  const generatedId = useId()
  const inputId = id ?? `ow-checkbox-${generatedId}`
  const inputRef = useRef<HTMLInputElement>(null)
  const messageId = `${inputId}-message`
  useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement)

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])

  const classes = [styles.wrapper, styles[size], className ?? ''].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      <label className={styles.label} htmlFor={inputId}>
        <input
          {...props}
          ref={inputRef}
          id={inputId}
          type="checkbox"
          className={styles.native}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={description || error ? messageId : undefined}
        />
        <span className={styles.box} aria-hidden="true"><span className={styles.check} /></span>
        <span className={styles.content}>
          {label && <span className={styles.text}>{label}</span>}
          {(description || error) && <span className={error ? styles.error : styles.description} id={messageId}>{error || description}</span>}
        </span>
      </label>
    </div>
  )
})
