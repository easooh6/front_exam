import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, expect, it, vi } from 'vitest'
import Modal from './Modal.jsx'

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function close() {
    this.open = false
  }
})

it('opens the dialog, runs the action and closes', async () => {
  const user = userEvent.setup()
  const handleConfirm = vi.fn()
  render(
    <Modal>
      <Modal.Trigger>Clear all</Modal.Trigger>
      <Modal.Content title="Clear favorites?">
        <Modal.Close onClick={handleConfirm}>Yes</Modal.Close>
      </Modal.Content>
    </Modal>,
  )
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Clear all' }))
  expect(screen.getByRole('dialog', { name: 'Clear favorites?' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Yes' }))
  expect(handleConfirm).toHaveBeenCalledOnce()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
