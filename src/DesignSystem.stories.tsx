import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion, Button, Checkbox, Input, MovieCard } from './index'

const meta = { title: 'Design System/Overview', parameters: { layout: 'fullscreen' }, tags: ['autodocs'] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const swatches = ['purple-50', 'purple-200', 'purple-400', 'purple-500', 'purple-700', 'purple-900', 'lavender-100']

export const Overview: Story = {
  render: () => (
    <main style={{ color: 'var(--ow-color-text)', fontFamily: 'var(--ow-font-body)', maxWidth: '70rem', padding: 'clamp(1rem, 4vw, 4rem)', margin: '0 auto' }}>
      <p style={{ color: 'var(--ow-color-primary)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>One Wave UI</p>
      <h1 style={{ fontFamily: 'var(--ow-font-display)', fontSize: 'clamp(2rem, 5vw, 4rem)', margin: '0 0 1rem' }}>Design system</h1>
      <p style={{ color: 'var(--ow-color-text-muted)', maxWidth: '42rem' }}>Молодёжный минимализм с кинематографичной атмосферой: мягкий glassmorphism, фиолетовое свечение и понятная иерархия.</p>
      <section style={{ marginTop: '3rem' }}>
        <h2>Colors</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>{swatches.map((name) => <div key={name} style={{ background: `var(--ow-color-${name})`, border: '1px solid var(--ow-color-border)', borderRadius: '0.75rem', color: name.includes('900') || name.includes('700') ? 'white' : 'var(--ow-color-text)', padding: '1rem', minWidth: '7rem' }}>{name}</div>)}</div>
      </section>
      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', marginTop: '3rem' }}>
        <div><h2>Typography</h2><h3 style={{ fontFamily: 'var(--ow-font-display)' }}>Unbounded accent</h3><p>Manrope body text with readable spacing.</p></div>
        <div><h2>Controls</h2><div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}><Button>Primary</Button><Button variant="glass">Glass</Button><Checkbox label="На одной волне" defaultChecked /></div><Input label="Поиск" placeholder="Найти фильм" fullWidth /></div>
      </section>
      <section style={{ marginTop: '3rem', maxWidth: '40rem' }}><h2>Patterns</h2><Accordion title="Почему glassmorphism умеренный?" defaultOpen variant="glass">Прозрачность помогает создать атмосферу, но контраст текста и фокус-состояния остаются приоритетом.</Accordion></section>
      <section style={{ marginTop: '3rem', maxWidth: '18rem' }}><MovieCard title="Design system" poster="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80" year="2026" genres={['UI', 'system']} rating="∞" /></section>
    </main>
  ),
}
