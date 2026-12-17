import { createElement, useEffect } from 'react'
import type { Decorator } from '@storybook/react-vite'
import './preview.css'

export const ThemeDecorator: Decorator = (Story, context) => {
  const theme = context.globals.theme === 'dark' ? 'dark' : 'light'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.dataset.theme = theme
    document.body.style.background = 'var(--ow-color-background)'
    document.body.style.color = 'var(--ow-color-text)'
    return () => {
      delete document.documentElement.dataset.theme
      delete document.body.dataset.theme
      document.body.style.removeProperty('background')
      document.body.style.removeProperty('color')
    }
  }, [theme])

  return createElement('div', { className: 'ow-storybook-theme', 'data-theme': theme }, createElement(Story))
}
