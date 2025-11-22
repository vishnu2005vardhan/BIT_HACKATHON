import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import PostProblemForm from '../components/PostProblemForm'

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('PostProblemForm Component', () => {
  const mockOnClose = jest.fn()

  beforeEach(() => {
    mockOnClose.mockClear()
  })

  it('renders form dialog when open', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    expect(screen.getByText('Post a Problem')).toBeInTheDocument()
  })

  it('does not render when closed', () => {
    renderWithRouter(<PostProblemForm isOpen={false} onClose={mockOnClose} />)
    expect(screen.queryByText('Post a Problem')).not.toBeInTheDocument()
  })

  it('renders all form fields', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    expect(screen.getByLabelText('Problem Title *')).toBeInTheDocument()
    expect(screen.getByLabelText('Problem Description *')).toBeInTheDocument()
    expect(screen.getByText('Technology Stack *')).toBeInTheDocument()
    expect(screen.getByLabelText('Budget ($) *')).toBeInTheDocument()
    expect(screen.getByText('Deadline *')).toBeInTheDocument()
  })

  it('validates title field', async () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const titleInput = screen.getByLabelText('Problem Title *')
    const submitButton = screen.getByText('Submit Problem')

    fireEvent.click(submitButton)
    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument()
    })
  })

  it('validates description length', async () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const descriptionTextarea = screen.getByLabelText('Problem Description *')
    const submitButton = screen.getByText('Submit Problem')

    fireEvent.change(descriptionTextarea, { target: { value: 'Short description' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Description must be at least 300 characters')).toBeInTheDocument()
    })
  })

  it('shows character count for description', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const descriptionTextarea = screen.getByLabelText('Problem Description *')

    fireEvent.change(descriptionTextarea, { target: { value: 'This is a test description that is long enough to meet the minimum requirements for the problem description field.' } })

    expect(screen.getByText('150/300 characters (minimum required)')).toBeInTheDocument()
  })

  it('validates budget field', async () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const budgetInput = screen.getByLabelText('Budget ($) *')
    const submitButton = screen.getByText('Submit Problem')

    fireEvent.change(budgetInput, { target: { value: '-100' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Budget must be a positive number')).toBeInTheDocument()
    })
  })

  it('validates deadline field', async () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const submitButton = screen.getByText('Submit Problem')

    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Deadline must be in the future')).toBeInTheDocument()
    })
  })

  it('allows technology selection', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const techButton = screen.getByText('Select technologies...')

    fireEvent.click(techButton)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Node.js')).toBeInTheDocument()
  })

  it('handles file upload', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const fileInput = screen.getByLabelText('File Upload (Optional)')

    const file = new File(['test content'], 'test.pdf', { type: 'application/pdf' })
    fireEvent.change(fileInput, { target: { files: [file] } })

    expect(screen.getByText('test.pdf (0.01 MB)')).toBeInTheDocument()
  })

  it('submits form successfully with valid data', async () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)

    const titleInput = screen.getByLabelText('Problem Title *')
    const descriptionTextarea = screen.getByLabelText('Problem Description *')
    const budgetInput = screen.getByLabelText('Budget ($) *')
    const submitButton = screen.getByText('Submit Problem')

    fireEvent.change(titleInput, { target: { value: 'Test Problem' } })
    fireEvent.change(descriptionTextarea, { target: { value: 'A'.repeat(300) } })
    fireEvent.change(budgetInput, { target: { value: '1000' } })

    // Select technologies
    const techButton = screen.getByText('Select technologies...')
    fireEvent.click(techButton)
    fireEvent.click(screen.getByText('React'))

    // Set future deadline
    const date = new Date()
    date.setDate(date.getDate() + 7) // 7 days from now

    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockOnClose).toHaveBeenCalled()
    })
  })

  it('calls onClose when cancel is clicked', () => {
    renderWithRouter(<PostProblemForm isOpen={true} onClose={mockOnClose} />)
    const cancelButton = screen.getByText('Cancel')

    fireEvent.click(cancelButton)
    expect(mockOnClose).toHaveBeenCalled()
  })
})
