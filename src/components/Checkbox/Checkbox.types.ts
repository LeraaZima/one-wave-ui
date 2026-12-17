import type { ChangeEvent, InputHTMLAttributes, ReactNode } from 'react'

export type CheckboxSize = 'sm' | 'md' | 'lg'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'className'> {
  label?: ReactNode
  description?: ReactNode
  error?: ReactNode
  size?: CheckboxSize
  indeterminate?: boolean
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  className?: string
}
