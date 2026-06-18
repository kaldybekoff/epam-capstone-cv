import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Button } from './Button'

describe('Button component', () => {
	it('renders correctly with only text (e.g., "Know more")', () => {
		render(
			<MemoryRouter>
				<Button text='Know more' link='/inner/page' />
			</MemoryRouter>
		)

		const link = screen.getByRole('link')
		const textSpan = screen.getByTestId('button-text')

		expect(link).toHaveAttribute('href', '/inner/page')
		expect(textSpan).toHaveTextContent('Know more')
		expect(textSpan.className).not.toMatch(/hideOnMobile/)
	})

	it('renders correctly with icon and "Go back" logic', () => {
		render(
			<MemoryRouter>
				<Button
					icon={<FontAwesomeIcon icon={faChevronLeft} />}
					text='Go back'
					link='/'
				/>
			</MemoryRouter>
		)

		const link = screen.getByRole('link')
		const textSpan = screen.getByTestId('button-text')
		const icon = screen.getByTestId('icon')

		expect(link).toHaveAttribute('href', '/')
		expect(textSpan).toHaveTextContent('Go back')
		expect(textSpan.className).toMatch(/hideOnMobile/)
		expect(icon).toBeInTheDocument()
	})

	it('does not apply hideOnMobile class if text is not "Go back"', () => {
		render(
			<MemoryRouter>
				<Button text='Details' link='/details' />
			</MemoryRouter>
		)

		const textSpan = screen.getByTestId('button-text')
		expect(textSpan).toHaveTextContent('Details')
		expect(textSpan.className).not.toMatch(/hideOnMobile/)
	})
})
