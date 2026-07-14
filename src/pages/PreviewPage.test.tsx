import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { KonverterProvider } from '../state/KonverterContext'
import { PreviewPage } from './PreviewPage'

function renderPreview() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <KonverterProvider>
          <PreviewPage />
        </KonverterProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

afterEach(cleanup)

describe('PreviewPage', () => {
  it('expands and collapses publication chapters accessibly', () => {
    renderPreview()

    const firstChapter = screen.getByRole('button', { name: '1. Introduction' })
    const secondChapter = screen.getByRole('button', { name: '2. Current law' })

    expect(firstChapter).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Origins' })).toBeVisible()
    expect(secondChapter).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(secondChapter)
    expect(secondChapter).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Funeral and burial instructions in legislation' })).toBeVisible()

    fireEvent.click(firstChapter)
    expect(firstChapter).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Origins' })).not.toBeInTheDocument()
  })

  it('opens the real Chapter 1 content and returns to the publication landing page', () => {
    renderPreview()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    fireEvent.click(screen.getByRole('link', { name: 'Origins' }))

    expect(screen.getByRole('heading', { level: 1, name: '1. Introduction' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Origins' })).toBeInTheDocument()
    expect(screen.getByText(/On 25 June 2015, the Commission initiated/)).toBeInTheDocument()
    expect(screen.getByText(/The survey received 311 responses/)).toBeInTheDocument()
    expect(screen.getByText('1.31')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Origins' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'Funeral and Burial Instructions' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Funeral and Burial Instructions: Report' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Contents' })).toBeInTheDocument()
  })

  it('opens the selected subsection in the reader navigation', () => {
    renderPreview()

    fireEvent.click(screen.getByRole('link', { name: 'Structure of the report' }))

    expect(screen.getByRole('link', { name: 'Structure of the report' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getByText('This report is divided into ten chapters.')).toBeInTheDocument()
  })
})
