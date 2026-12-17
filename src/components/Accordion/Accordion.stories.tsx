import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Accordion } from './Accordion'

const meta = { title: 'Components/Accordion', component: Accordion, tags: ['autodocs'], args: { title: 'Как работает совместный выбор?', children: 'Каждый участник отмечает фильмы, которые хочет посмотреть. Общие совпадения появляются в общей подборке.' }, parameters: { docs: { description: { component: 'Раскрывающаяся секция для дополнительных сведений и FAQ.' } } }, argTypes: { title: { control: 'text' }, children: { control: 'text' }, variant: { control: 'inline-radio', options: ['default', 'glass'] }, open: { control: 'boolean' }, defaultOpen: { control: 'boolean' }, disabled: { control: 'boolean' } } } satisfies Meta<typeof Accordion>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const trigger = canvas.getByRole('button'); await userEvent.click(trigger); expect(trigger).toHaveAttribute('aria-expanded', 'true') } }
export const Open: Story = { args: { defaultOpen: true } }
export const Glass: Story = { args: { variant: 'glass', defaultOpen: true } }
export const Disabled: Story = { args: { disabled: true } }
