// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test } from 'vitest'

import App from '@/App.tsx'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
})

test('renders QR code generator and toggles color mode', () => {
  render(<App />)

  const toggleButton = screen.getByRole('button', { name: /switch to (dark|light) mode/i })
  expect(toggleButton).toBeInTheDocument()

  const initialLabel = toggleButton.getAttribute('aria-label')
  fireEvent.click(toggleButton)
  expect(toggleButton.getAttribute('aria-label')).not.toBe(initialLabel)
})

test('switches QR code type and validates empty text submission', () => {
  render(<App />)

  const wifiButton = screen.getByRole('button', { name: 'wifi' })
  fireEvent.click(wifiButton)
  expect(screen.getByText(/WPA\/WPA2\/WPA3/i)).toBeInTheDocument()

  const textButton = screen.getByRole('button', { name: 'text' })
  fireEvent.click(textButton)

  const generateButton = screen.getByRole('button', { name: /generate/i })
  fireEvent.click(generateButton)

  expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
})
