import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type AccordionVariant = 'default' | 'glass'

export interface AccordionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'className' | 'onChange'> {
  title: ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  icon?: ReactNode
  variant?: AccordionVariant
  className?: string
}
