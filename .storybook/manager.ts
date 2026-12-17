import { addons } from 'storybook/manager-api'
import { themes } from 'storybook/theming'

addons.setConfig({
  theme: {
    ...themes.light,
    brandTitle: 'На одной волне - UI Kit',
    brandUrl: '/',
    brandTarget: '_self',
  },
})
