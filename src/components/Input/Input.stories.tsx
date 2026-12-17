import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Название фильма', placeholder: 'Например, «Паразиты»' },
  parameters: { docs: { description: { component: 'Поле ввода с label, подсказкой, ошибкой и визуальным focus-состоянием.' } } },
  argTypes: { label: { control: 'text' }, helperText: { control: 'text' }, error: { control: 'text' }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, type: { control: 'select', options: ['text', 'search', 'email', 'password'] }, disabled: { control: 'boolean' }, required: { control: 'boolean' }, fullWidth: { control: 'boolean' } },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const input = canvas.getByRole('textbox'); await userEvent.type(input, 'Интерстеллар'); expect(input).toHaveValue('Интерстеллар') } }
export const Error: Story = { args: { error: 'Введите название фильма', defaultValue: '' } }
export const WithHelper: Story = { args: { helperText: 'Минимум 2 символа' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Недоступное поле' } }
export const Search: Story = { args: { type: 'search', label: 'Поиск', placeholder: 'Найти фильм' } }
