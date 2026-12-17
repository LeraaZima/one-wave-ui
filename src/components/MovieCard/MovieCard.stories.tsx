import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { MovieCard } from './MovieCard'
import demoPoster from '../../assets/movie-poster.svg'

const movie = { title: 'Паразиты', poster: demoPoster, year: 2019, genres: ['драма', 'триллер'], rating: 8.5, description: 'История двух семей, которые неожиданно оказываются на одной волне.' }
const meta = { title: 'Components/MovieCard', component: MovieCard, tags: ['autodocs'], args: { ...movie, onSelect: fn(), onLike: fn(), onDetails: fn() }, parameters: { docs: { description: { component: 'Карточка фильма для совместного выбора, оценки и быстрого доступа к действиям.' } } }, argTypes: { title: { control: 'text' }, poster: { control: 'text' }, year: { control: 'text' }, genres: { control: 'object' }, rating: { control: 'text' }, description: { control: 'text' }, variant: { control: 'inline-radio', options: ['default', 'compact', 'featured'] }, isSelected: { control: 'boolean' }, isLiked: { control: 'boolean' }, loading: { control: 'boolean' } } } satisfies Meta<typeof MovieCard>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: /выбрать фильм/i })); expect(args.onSelect).toHaveBeenCalled() } }
export const Selected: Story = { args: { isSelected: true, isLiked: true, onLike: fn() } }
export const Compact: Story = { args: { variant: 'compact', onLike: fn() } }
export const Loading: Story = { args: { loading: true } }
export const Fallback: Story = { args: { poster: '/missing-movie-poster.svg' } }
