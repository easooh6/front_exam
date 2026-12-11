import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import Button from './Button.jsx'

const ESCAPE_KEY = 'Escape'

const ModalContext = createContext(null)

function useModalContext() {
  const context = useContext(ModalContext)
  if (!context) throw new Error('Modal parts must be used inside Modal')
  return context
}

export default function Modal({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const titleId = useId()
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const value = useMemo(() => ({ isOpen, open, close, titleId }), [isOpen, open, close, titleId])

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

function ModalTrigger({ children, ...rest }) {
  const { open } = useModalContext()
  return (
    <Button onClick={open} {...rest}>
      {children}
    </Button>
  )
}

function ModalContent({ title, children }) {
  const { isOpen, close, titleId } = useModalContext()
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    dialogRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === ESCAPE_KEY) close()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close])

  if (!isOpen) return null

  return (
    <div role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} ref={dialogRef}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </div>
  )
}

function ModalClose({ children, ...rest }) {
  const { close } = useModalContext()
  return (
    <Button variant="secondary" onClick={close} {...rest}>
      {children}
    </Button>
  )
}

Modal.Trigger = ModalTrigger
Modal.Content = ModalContent
Modal.Close = ModalClose
