import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach,expect,test,vi } from 'vitest'
import App from './App'

vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({
  columns: [
    {id:'TODO',title:'To Do'}, {id:'IN_PROGRESS',title:'In Progress'},
    {id:'TESTING',title:'Testing'}, {id:'DONE',title:'Done'},
  ],
  tasks: [],
}), {status:200,headers:{'Content-Type':'application/json'}})))

function setSystemTheme(dark:boolean) {
  vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query:string)=>({
    matches: dark && query === '(prefers-color-scheme: dark)',
    media: query,
    onchange:null,
    addEventListener:vi.fn(),
    removeEventListener:vi.fn(),
    addListener:vi.fn(),
    removeListener:vi.fn(),
    dispatchEvent:vi.fn(),
  })))
}

beforeEach(()=>{
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  setSystemTheme(false)
})

test('renders fixed board columns', async () => {
  render(<App />)
  expect(await screen.findByText('To Do')).toBeInTheDocument()
  expect(screen.getByText('In Progress')).toBeInTheDocument()
  expect(screen.getByText('Testing')).toBeInTheDocument()
  expect(screen.getByText('Done')).toBeInTheDocument()
})

test('board-level task form opens and refresh reloads', async () => {
  render(<App />)
  await screen.findByText('To Do')
  screen.getByRole('button',{name:'New task'}).click()
  await screen.findByText('New task',{selector:'h2'})
  screen.getByRole('button',{name:'Cancel'}).click()
  const callsBefore=vi.mocked(fetch).mock.calls.length
  screen.getByRole('button',{name:'Refresh'}).click()
  await vi.waitFor(()=>expect(vi.mocked(fetch).mock.calls.length).toBeGreaterThan(callsBefore))
})

test('uses system preference and invalid saved preference falls back', async () => {
  setSystemTheme(true)
  window.localStorage.setItem('kanban-theme','invalid')
  render(<App />)
  await screen.findByText('To Do')
  expect(document.documentElement).toHaveClass('dark')
})

test('switches themes and persists an explicit choice', async () => {
  render(<App />)
  await screen.findByText('To Do')
  const darkButton=screen.getByRole('button',{name:'Dark'})
  fireEvent.click(darkButton)
  expect(document.documentElement).toHaveClass('dark')
  expect(darkButton).toHaveAttribute('aria-pressed','true')
  expect(window.localStorage.getItem('kanban-theme')).toBe('dark')

  fireEvent.click(screen.getByRole('button',{name:'Light'}))
  expect(document.documentElement).not.toHaveClass('dark')
  expect(window.localStorage.getItem('kanban-theme')).toBe('light')
})

test('restores a valid saved preference', async () => {
  window.localStorage.setItem('kanban-theme','dark')
  render(<App />)
  await screen.findByText('To Do')
  expect(document.documentElement).toHaveClass('dark')
  expect(screen.getByRole('button',{name:'Dark'})).toHaveAttribute('aria-pressed','true')
})
