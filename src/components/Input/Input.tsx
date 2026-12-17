import { forwardRef, useId } from 'react'
import type { InputProps } from './Input.types'
import styles from './Input.module.css'

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, error, size = 'md', startIcon, endIcon, fullWidth = false, id, className, ...props },
  ref,
) {
  const generatedId = useId()
  const inputId = id ?? `ow-input-${generatedId}`
  const messageId = `${inputId}-message`
  const classes = [styles.field, styles[size], fullWidth ? styles.fullWidth : '', className ?? ''].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      {label && <label className={styles.label} htmlFor={inputId}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>}
      <div className={styles.control}>
        {startIcon && <span className={styles.icon} aria-hidden="true">{startIcon}</span>}
        <input
          {...props}
          ref={ref}
          id={inputId}
          className={styles.input}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={helperText || error ? messageId : undefined}
        />
        {endIcon && <span className={styles.icon} aria-hidden="true">{endIcon}</span>}
      </div>
      {(error || helperText) && <p className={error ? styles.error : styles.helper} id={messageId} role={error ? 'alert' : undefined}>{error || helperText}</p>}
    </div>
  )
})
