import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Index from '../pages/Index'

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('Index Component', () => {
  it('renders main heading', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('Get your IT problems solved by verified experts.')).toBeInTheDocument()
    expect(screen.getByText('Safe. Transparent. Milestone-based.')).toBeInTheDocument()
  })

  it('renders role selector buttons', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('I Need Help')).toBeInTheDocument()
    expect(screen.getByText("I'm an Expert")).toBeInTheDocument()
  })

  it('role selection updates state', () => {
    renderWithRouter(<Index />)
    const helpButton = screen.getByText('I Need Help')
    const expertButton = screen.getByText("I'm an Expert")

    fireEvent.click(helpButton)
    expect(helpButton).toHaveClass('bg-primary')

    fireEvent.click(expertButton)
    expect(expertButton).toHaveClass('bg-primary')
  })

  it('shows get started button when role selected', () => {
    renderWithRouter(<Index />)
    fireEvent.click(screen.getByText('I Need Help'))
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('renders skill cloud', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Backend')).toBeInTheDocument()
    expect(screen.getByText('Cloud')).toBeInTheDocument()
  })

  it('renders stats section', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('10K+')).toBeInTheDocument()
    expect(screen.getByText('Problems Solved')).toBeInTheDocument()
    expect(screen.getByText('5K+')).toBeInTheDocument()
    expect(screen.getByText('Expert Developers')).toBeInTheDocument()
  })

  it('renders features section', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('Escrow Protection')).toBeInTheDocument()
    expect(screen.getByText('Verified Experts')).toBeInTheDocument()
    expect(screen.getByText('Milestone-Based')).toBeInTheDocument()
  })

  it('renders how it works section', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('Post Problem')).toBeInTheDocument()
    expect(screen.getByText('Get Proposals')).toBeInTheDocument()
    expect(screen.getByText('Track Progress')).toBeInTheDocument()
    expect(screen.getByText('Review & Pay')).toBeInTheDocument()
  })

  it('renders testimonials', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('Trusted by Developers')).toBeInTheDocument()
    expect(screen.getByText('Sarah Chen')).toBeInTheDocument()
    expect(screen.getByText('Marcus Johnson')).toBeInTheDocument()
  })

  it('renders footer', () => {
    renderWithRouter(<Index />)
    expect(screen.getByText('© 2025 SkillBridge AI. All rights reserved.')).toBeInTheDocument()
  })
})
