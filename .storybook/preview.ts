import type { Preview } from '@storybook/react-vite'
import '../src/styles/fonts.css'
import '../src/styles/tokens.css'
import '../src/styles/themes.css'
import { ThemeDecorator } from './ThemeDecorator'

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global color theme',
      defaultValue: 'light',
      toolbar: { icon: 'paintbrush', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
  },
  decorators: [
    ThemeDecorator,
  ],
  parameters: {
    a11y: {
      config: { rules: [{ id: 'color-contrast', enabled: true }] },
    },
    layout: 'centered',
    backgrounds: {
      default: 'lavender',
      values: [
        { name: 'lavender', value: '#fbfaff' },
        { name: 'night', value: '#171126' },
      ],
    },
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '375px', height: '667px' } },
        tablet: { name: 'Tablet', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
}

export default preview
