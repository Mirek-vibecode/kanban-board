import { render, screen } from '@testing-library/react'
import { expect,test,vi } from 'vitest'
import App from './App'

vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({
  columns: [
    {id:'TODO',title:'To Do'}, {id:'IN_PROGRESS',title:'In Progress'},
    {id:'TESTING',title:'Testing'}, {id:'DONE',title:'Done'},
  ],
  tasks: [],
}), {status:200,headers:{'Content-Type':'application/json'}})))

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
