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
      <Modal.Trigger>Очистить всё</Modal.Trigger>
      <Modal.Content title="Очистить избранное?">
        <Modal.Close onClick={handleConfirm}>Да</Modal.Close>
      </Modal.Content>
    </Modal>,
  )
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Очистить всё' }))
  expect(screen.getByRole('dialog', { name: 'Очистить избранное?' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Да' }))
  expect(handleConfirm).toHaveBeenCalledOnce()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
