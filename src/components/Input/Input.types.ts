import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'className'> {
  label?: ReactNode
  helperText?: ReactNode
  error?: ReactNode
  size?: InputSize
  startIcon?: ReactNode
  endIcon?: ReactNode
  fullWidth?: boolean
  className?: string
}
