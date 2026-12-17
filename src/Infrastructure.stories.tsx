import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Infrastructure/One Wave UI',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const ReadyForComponents: Story = {
  render: () => (
    <section style={{ color: 'var(--ow-color-text)', maxWidth: 480 }}>
      <h1>One Wave UI</h1>
      <p>Storybook настроен. Компоненты будут добавлены на следующем этапе.</p>
    </section>
  ),
}
