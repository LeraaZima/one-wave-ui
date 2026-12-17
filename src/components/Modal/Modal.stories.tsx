import { useState } from 'react'
import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '../Button'
import { Modal } from './Modal'

const meta = { title: 'Components/Modal', component: Modal, tags: ['autodocs'], parameters: { layout: 'fullscreen', docs: { description: { component: 'Модальное окно с focus trap, Escape, overlay close и восстановлением фокуса.' } } }, args: { open: false, onClose: () => undefined, title: 'Добавить фильм', description: 'Расскажите команде, что хотите посмотреть вместе.', children: 'Содержимое окна' }, argTypes: { title: { control: 'text' }, description: { control: 'text' }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'fullscreen'] }, open: { control: 'boolean' }, closeOnOverlayClick: { control: 'boolean' }, closeOnEscape: { control: 'boolean' }, showCloseButton: { control: 'boolean' } } } satisfies Meta<typeof Modal>
export default meta
type Story = StoryObj<typeof meta>

function ModalExample(args: ComponentProps<typeof Modal>) {
  const [open, setOpen] = useState(false)
  const close = () => { setOpen(false); args.onClose() }
  return <><Button onClick={() => setOpen(true)}>Открыть окно</Button><Modal {...args} open={open} onClose={close} footer={<><Button variant="ghost" onClick={close}>Отмена</Button><Button onClick={close}>Сохранить</Button></>}><p>Добавьте фильм в общую подборку друзей.</p></Modal></>
}

export const Interactive: Story = { render: (args) => <ModalExample {...args} />, play: async ({ canvasElement }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: 'Открыть окно' })); expect(await canvas.findByRole('dialog')).toBeVisible(); await userEvent.keyboard('{Escape}') } }
export const Small: Story = { render: (args) => <ModalExample {...args} size="sm" /> }
export const WithoutCloseButton: Story = { render: (args) => <ModalExample {...args} showCloseButton={false} /> }
