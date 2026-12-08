import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { site } from './portfolio'

beforeEach(() => {
  window.scrollTo = jest.fn()
  Element.prototype.scrollIntoView = jest.fn()
})

const renderAt = (path) =>
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

test.each([
  ['/', /building for scale/i],
  ['/projects', /technical projects/i],
  ['/about', /intersection of/i],
  ['/garage', /four wheels/i],
  ['/blog', /under the hood with amg/i],
  ['/blog/ai-made-us-faster-who-reviews-it', /who reviews it all/i],
  ['/blog/www-ftp-and-ai', /what comes after www/i],
  ['/blog/designing-for-late-data', /missed a shift/i],
  ['/blog/technical-debt-is-a-planning-decision', /planning decision/i],
  ['/blog/whats-next-for-the-e36', /next for the e36/i],
  ['/blog/no-such-post', /missed a shift/i],
  ['/nope', /missed a shift/i],
])('%s renders its heading', (path, heading) => {
  renderAt(path)
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeTruthy()
})

test('home and about link to the resume', () => {
  const { unmount } = renderAt('/')
  const links = screen.getAllByRole('link', { name: 'Resume' }) // intro button and phone menu
  expect(links.length).toBe(2)
  for (const a of links) expect(a.getAttribute('href')).toBe(site.resume)
  unmount()
  renderAt('/about')
  expect(screen.getByRole('link', { name: /download resume/i }).getAttribute('href')).toBe(site.resume)
})

test('internet article links the DNS interview at the quoted moment', () => {
  renderAt('/blog/www-ftp-and-ai')
  expect(screen.getByRole('link', { name: /watch at 10:22/i }).getAttribute('href')).toBe('https://youtu.be/LT4iVeUoL18?t=622')
  expect(screen.getByRole('link', { name: 'UTCPs' }).getAttribute('href')).toBe('https://www.utcp.io/')
})

test('projects page links the jetwall source', () => {
  renderAt('/projects')
  screen.getByRole('heading', { name: 'jetwall' })
  expect(screen.getAllByRole('link', { name: /view source/i }).map((a) => a.getAttribute('href'))).toContain('https://github.com/AbishaiMarkGundy/jetwall')
  expect(screen.getAllByRole('link', { name: /live demo/i }).map((a) => a.getAttribute('href'))).toContain('https://jetwall-demo.netlify.app')
})

test('projects page links the live Cymbal.com site', () => {
  renderAt('/projects')
  screen.getByRole('heading', { name: 'Cymbal.com' })
  screen.getByText(/find the best deals/i)
  expect(screen.getAllByRole('link', { name: /live demo/i }).map((a) => a.getAttribute('href'))).toContain('https://cymbal-com.netlify.app')
})

test('projects page shows PipeCraft with its demo video and live link', () => {
  const { container } = renderAt('/projects')
  screen.getByRole('heading', { name: 'PipeCraft' })
  const video = container.querySelector('video[src="/videos/pipecraft-demo.mp4"]')
  expect(video).not.toBeNull()
  expect(video.getAttribute('poster')).toBe('/images/pipecraft.jpg')
  expect(screen.getAllByRole('link', { name: /live demo/i }).map((a) => a.getAttribute('href'))).toContain('https://pipecraft-demo.netlify.app')
})

test('jetwall post shows the light streaks picture', () => {
  renderAt('/blog/ai-made-us-faster-who-reviews-it')
  expect(screen.getByRole('img', { name: /streaks of light/i }).getAttribute('src')).toBe('/images/pr-light-streaks.svg')
})

test('garage shows photos, not illustrations', () => {
  const { container } = renderAt('/garage')
  expect(screen.getByRole('img', { name: 'BMW E36' })).toBeTruthy()
  expect(screen.getByRole('img', { name: /ninja 400/i })).toBeTruthy()
  expect(container.querySelector('.vehicle .art')).toBeNull()
})

test('home shows every project: big ones two-thirds wide, small ones one-third', () => {
  renderAt('/')
  const card = (name) => screen.getByRole('heading', { name }).closest('article')
  for (const name of ['Cymbal.com', 'jetwall', 'PipeCraft', 'receipt-dle']) expect(card(name).classList.contains('span-8')).toBe(true)
  for (const name of ['PintOS', 'F1Tenth Autonomous Car', 'Web Spider & PageRank']) expect(card(name).classList.contains('span-4')).toBe(true)
})

test('project rows alternate: big then small, then small then big', () => {
  const { container } = renderAt('/projects')
  const names = [...container.querySelectorAll('.bento > .card')].map((el) => el.querySelector('h2, h3').textContent)
  expect(names).toEqual([
    'Cymbal.com', 'PintOS', 'F1Tenth Autonomous Car', 'jetwall', 'PipeCraft', 'Web Spider & PageRank', 'Huffman Encoder', 'receipt-dle',
    'Talos Prime', 'Text Categorization', 'Relevance Feedback', 'TripTab', 'Flutter Login Tool', 'Cookies & Web Attacks Lab', 'More on GitHub',
  ])
})

test('home shows only the featured projects', () => {
  renderAt('/')
  screen.getByRole('heading', { name: 'receipt-dle' })
  expect(screen.queryByRole('heading', { name: 'Talos Prime' })).toBeNull()
  expect(screen.queryByRole('heading', { name: 'TripTab' })).toBeNull()
})

test('every project has a drawing', () => {
  const { container } = renderAt('/projects')
  for (const media of container.querySelectorAll('.project__media')) expect(media.querySelector('svg, img, video')).not.toBeNull()
})

test('phone menu: opens with a backdrop, locks page scroll, closes on backdrop tap or Escape', () => {
  const { container } = renderAt('/')
  const toggle = screen.getByRole('button', { name: 'Menu' })
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('true')
  expect(document.body.classList.contains('menu-open')).toBe(true)
  fireEvent.click(container.querySelector('.nav__backdrop'))
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(document.body.classList.contains('menu-open')).toBe(false)
  fireEvent.click(toggle)
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(container.querySelector('.nav__backdrop')).toBeNull()
})

test('home puts the intro heading before the hero panels', () => {
  const { container } = renderAt('/')
  const top = container.querySelector('.home-top')
  expect(top.firstElementChild.querySelector('h1')).not.toBeNull()
})
