import { expect, test, type Page } from '@playwright/test'

const stories = [
  ['button', 'components-button--primary'],
  ['input', 'components-input--default'],
  ['checkbox', 'components-checkbox--default'],
  ['movie-card', 'components-moviecard--default'],
  ['accordion', 'components-accordion--default'],
  ['modal', 'components-modal--interactive'],
] as const
const themes = ['light', 'dark'] as const
const viewports = [375, 768, 1440] as const

test('[storybook] configured Storybook story ids exist in index.json', async ({ request }) => {
  const response = await request.get('/index.json')
  expect(response.ok()).toBe(true)
  const index = await response.json() as { entries: Record<string, { type?: string }> }
  for (const [, story] of stories) {
    expect(index.entries[story]).toMatchObject({ type: 'story' })
  }
})

async function openStory(page: Page, story: string, theme: string, width: number) {
  const pageErrors: string[] = []
  const consoleErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()) })
  await page.setViewportSize({ width, height: width < 600 ? 800 : 900 })
  await page.goto(`/iframe.html?id=${story}&viewMode=story&globals=theme:${theme}`)
  return { pageErrors, consoleErrors }
}

async function expectComponentRendered(page: Page, component: string) {
  await expect(page.locator('#storybook-root')).toBeVisible()
  const content = {
    button: page.getByRole('button', { name: 'Начать просмотр' }),
    input: page.getByRole('textbox', { name: 'Название фильма' }),
    checkbox: page.getByRole('checkbox', { name: 'Добавить в список просмотра' }),
    'movie-card': page.getByRole('button', { name: /выбрать фильм/i }),
    accordion: page.getByRole('button', { name: 'Как работает совместный выбор?' }),
    modal: page.getByRole('button', { name: 'Открыть окно' }),
  }[component]
  await expect(content).toBeVisible()
}

async function expectNoClipping(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  const clipped = await page.locator('#storybook-root *').evaluateAll((elements) => elements
    .filter((element) => {
      const rect = element.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1)
    })
    .map((element) => element.tagName.toLowerCase()))
  expect(clipped).toEqual([])
}

async function clearFocus(page: Page) {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
}

async function waitForStoryInteraction(page: Page, component: string) {
  if (component === 'input') {
    await expect(page.getByRole('textbox', { name: 'Название фильма' })).toHaveValue('Интерстеллар')
  }
  if (component === 'checkbox') {
    await expect(page.getByRole('checkbox', { name: 'Добавить в список просмотра' })).toBeChecked()
  }
  if (component === 'accordion') {
    await expect(page.getByRole('button', { name: 'Как работает совместный выбор?' })).toHaveAttribute('aria-expanded', 'true')
  }
  await page.evaluate(() => document.fonts.ready)
}

for (const [component, story] of stories) {
  for (const theme of themes) {
    for (const width of viewports) {
      test(`[functional] ${component} ${theme} ${width}px renders and has no runtime or layout errors`, async ({ page }) => {
        const { pageErrors, consoleErrors } = await openStory(page, story, theme, width)
        await expectComponentRendered(page, component)
        expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(theme)
        await expectNoClipping(page)
        expect(pageErrors).toEqual([])
        expect(consoleErrors).toEqual([])
      })

      test(`[visual] ${component} ${theme} ${width}px visual regression`, async ({ page }) => {
        await openStory(page, story, theme, width)
        await expectComponentRendered(page, component)
        await waitForStoryInteraction(page, component)
        await clearFocus(page)
        await expect(page).toHaveScreenshot(`${component}-${theme}-${width}.png`, { fullPage: true, animations: 'disabled' })
      })
    }
  }
}
