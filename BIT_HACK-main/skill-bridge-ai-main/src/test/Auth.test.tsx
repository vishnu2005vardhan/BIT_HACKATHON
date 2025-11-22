import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Auth from '../pages/Auth'

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('Auth Component', () => {
  test('renders sign in and sign up tabs', () => {
    renderWithRouter(<Auth />)
    expect(screen.getByText('Sign In')).toBeInTheDocument()
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
  })

  test('renders social login buttons', () => {
    renderWithRouter(<Auth />)
    expect(screen.getByText('Continue with Google')).toBeInTheDocument()
    expect(screen.getByText('Continue with GitHub')).toBeInTheDocument()
  })

  test('renders sign in form fields', () => {
    renderWithRouter(<Auth />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  test('renders sign up form fields', () => {
    renderWithRouter(<Auth />)
    fireEvent.click(screen.getByText('Sign Up'))
    expect(screen.getByLabelText('Full Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  test('role toggle changes state', () => {
    renderWithRouter(<Auth />)
    fireEvent.click(screen.getByText('Sign Up'))

    const userButton = screen.getByText('User (Problem Poster)')
    const expertButton = screen.getByText('Expert')

    // Initially user role
    expect(userButton).toHaveClass('bg-primary')

    // Switch to expert
    fireEvent.click(expertButton)
    expect(expertButton).toHaveClass('bg-secondary')
  })

  test('renders logo and branding', () => {
    renderWithRouter(<Auth />)
    expect(screen.getByText('SkillBridge AI')).toBeInTheDocument()
  })

  test('renders back to home link', () => {
    renderWithRouter(<Auth />)
    expect(screen.getByText('← Back to home')).toBeInTheDocument()
  })
})
