import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'
import { KonverterProvider } from './state/KonverterContext'

function renderApp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/upload']}>
        <KonverterProvider>
          <App />
        </KonverterProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('Konverter frontend', () => {
  it('renders the upload stage and pipeline navigation', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: 'Upload document' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Review pipeline' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Review flags/i })).toBeDisabled()
  })
})
