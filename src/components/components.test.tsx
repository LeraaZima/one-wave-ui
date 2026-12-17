import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Accordion } from './Accordion'
import { Button } from './Button'
import { Checkbox } from './Checkbox'
import { Input } from './Input'
import { Modal } from './Modal'
import { MovieCard } from './MovieCard'

describe('Button', () => {
  it('handles click and keyboard activation', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Выбрать</Button>)
    const button = screen.getByRole('button', { name: 'Выбрать' })
    await user.click(button)
    button.focus()
    await user.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('prevents interaction when disabled or loading', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<><Button disabled onClick={onClick}>Недоступно</Button><Button loading onClick={onClick}>Сохранить</Button></>)
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toBeDisabled()
    expect(buttons[1]).toBeDisabled()
    await user.click(buttons[0])
    expect(onClick).not.toHaveBeenCalled()
  })

  it('renders all visual variants and sizes', () => {
    const { rerender } = render(<Button variant="ghost" size="lg">Ghost</Button>)
    expect(screen.getByRole('button').className).toContain('ghost')
    expect(screen.getByRole('button').className).toContain('lg')
    rerender(<Button variant="danger" size="sm">Danger</Button>)
    expect(screen.getByRole('button').className).toContain('danger')
    expect(screen.getByRole('button').className).toContain('sm')
  })
})

describe('Input', () => {
  it('supports uncontrolled typing, label, helper and error states', async () => {
    const user = userEvent.setup()
    render(<Input label="Название" helperText="Минимум два символа" error="Обязательное поле" />)
    const input = screen.getByLabelText('Название')
    await user.type(input, 'Интерстеллар')
    expect(input).toHaveValue('Интерстеллар')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Обязательное поле')).toBeInTheDocument()
  })

  it('supports controlled value updates and disabled state', async () => {
    const user = userEvent.setup()
    function ControlledInput() {
      const [value, setValue] = useState('')
      return <Input label="Поиск" value={value} onChange={(event) => setValue(event.target.value)} disabled={value === 'lock'} />
    }
    render(<ControlledInput />)
    const input = screen.getByLabelText('Поиск')
    await user.type(input, 'lock')
    expect(input).toHaveValue('lock')
    expect(input).toBeDisabled()
  })
})

describe('Checkbox', () => {
  it('supports checked and unchecked keyboard interaction', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Запомнить выбор" />)
    const checkbox = screen.getByRole('checkbox')
    checkbox.focus()
    await user.keyboard('[Space]')
    expect(checkbox).toBeChecked()
    await user.keyboard('[Space]')
    expect(checkbox).not.toBeChecked()
  })

  it('supports indeterminate and disabled states', () => {
    render(<><Checkbox label="Частичный выбор" indeterminate /><Checkbox label="Недоступно" disabled /></>)
    expect(screen.getByRole('checkbox', { name: 'Частичный выбор' })).toBePartiallyChecked()
    expect(screen.getByRole('checkbox', { name: 'Недоступно' })).toBeDisabled()
  })
})

describe('MovieCard', () => {
  const movie = { title: 'Паразиты', poster: 'poster.jpg', year: 2019, genres: ['драма', 'триллер'], rating: 8.5 }

  it('renders movie data and handles selection and like actions', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onLike = vi.fn()
    render(<MovieCard {...movie} onSelect={onSelect} onLike={onLike} />)
    expect(screen.getByText('Паразиты')).toBeInTheDocument()
    expect(screen.getByText(/2019/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /выбрать фильм/i }))
    await user.click(screen.getByRole('button', { name: /добавить в избранное/i }))
    expect(onSelect).toHaveBeenCalledOnce()
    expect(onLike).toHaveBeenCalledOnce()
  })

  it('marks loading and shows a fallback for an unavailable poster', () => {
    render(<MovieCard {...movie} loading />)
    const mainButton = screen.getByRole('button', { name: /выбрать фильм/i })
    expect(mainButton).toBeDisabled()
    fireEvent.error(screen.getByRole('img', { name: /постер фильма/i }))
    expect(screen.getByRole('img', { name: /недоступен/i })).toBeInTheDocument()
  })
})

describe('Accordion', () => {
  it('opens and closes in uncontrolled mode with keyboard', async () => {
    const user = userEvent.setup()
    render(<Accordion title="Подробнее">Описание фильма</Accordion>)
    const trigger = screen.getByRole('button', { name: 'Подробнее' })
    trigger.focus()
    await user.keyboard('[Enter]')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('[Space]')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports controlled state and disabled state', async () => {
    const user = userEvent.setup()
    function ControlledAccordion() {
      const [open, setOpen] = useState(false)
      return <Accordion title="Контролируемый" open={open} onOpenChange={setOpen}>Контент</Accordion>
    }
    render(<><ControlledAccordion /><Accordion title="Отключён" disabled>Контент</Accordion></>)
    const controlled = screen.getByRole('button', { name: 'Контролируемый' })
    await user.click(controlled)
    expect(controlled).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Отключён' })).toBeDisabled()
  })
})

describe('Modal', () => {
  it('opens, locks scroll, traps focus and restores focus after close', async () => {
    const user = userEvent.setup()
    function ModalHarness() {
      const [open, setOpen] = useState(false)
      return <><button type="button" onClick={() => setOpen(true)}>Открыть модальное окно</button><Modal open={open} onClose={() => setOpen(false)} title="Подтверждение"><button type="button">Первое действие</button><button type="button">Последнее действие</button></Modal></>
    }
    render(<ModalHarness />)
    const opener = screen.getByRole('button', { name: 'Открыть модальное окно' })
    await user.click(opener)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')
    const close = screen.getByRole('button', { name: 'Закрыть' })
    close.focus()
    await user.tab({ shift: true })
    expect(screen.getByRole('button', { name: 'Последнее действие' })).toHaveFocus()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(opener).toHaveFocus())
    expect(document.body.style.overflow).toBe('')
  })

  it('closes on overlay click', async () => {
    const onClose = vi.fn()
    render(<Modal open onClose={onClose} title="Окно">Контент</Modal>)
    fireEvent.mouseDown(screen.getByRole('presentation'))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
