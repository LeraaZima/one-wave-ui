import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Добавить в список просмотра' },
  parameters: { docs: { description: { component: 'Доступный переключатель для выбора фильма или пользовательской настройки.' } } },
  argTypes: { label: { control: 'text' }, description: { control: 'text' }, error: { control: 'text' }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, checked: { control: 'boolean' }, defaultChecked: { control: 'boolean' }, indeterminate: { control: 'boolean' }, disabled: { control: 'boolean' } },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const checkbox = canvas.getByRole('checkbox'); await userEvent.click(checkbox); expect(checkbox).toBeChecked() } }
export const Checked: Story = { args: { defaultChecked: true } }
export const WithDescription: Story = { args: { description: 'Будем учитывать этот выбор для общей подборки' } }
export const Error: Story = { args: { error: 'Подтвердите согласие' } }
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
