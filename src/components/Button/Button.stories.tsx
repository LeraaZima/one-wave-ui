import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Начать просмотр', onClick: fn() },
  parameters: { docs: { description: { component: 'Универсальная кнопка для основных действий и состояний интерфейса.' } } },
  argTypes: {
    children: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'glass', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>
export const Primary: Story = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button')); expect(args.onClick).toHaveBeenCalled() } }
export const Glass: Story = { args: { variant: 'glass', children: 'Войти в комнату' } }
export const Loading: Story = { args: { loading: true, children: 'Подтвердить' } }
export const Disabled: Story = { args: { disabled: true, children: 'Недоступно' } }
export const AllVariants: Story = {
  render: () => <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>{(['primary', 'secondary', 'ghost', 'glass', 'danger'] as const).map((variant) => <Button key={variant} variant={variant}>{variant}</Button>)}</div>,
  args: { size: 'sm' },
}
