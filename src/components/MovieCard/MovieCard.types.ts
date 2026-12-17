import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type MovieCardVariant = 'default' | 'compact' | 'featured'

export interface MovieCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'className'> {
  title: string
  poster: string
  year?: string | number
  genres?: string[]
  rating?: string | number
  description?: ReactNode
  isSelected?: boolean
  isLiked?: boolean
  loading?: boolean
  variant?: MovieCardVariant
  onSelect?: () => void
  onLike?: () => void
  onDetails?: () => void
  className?: string
}
