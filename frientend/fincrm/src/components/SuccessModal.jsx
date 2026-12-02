import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './SuccessModal.css'

export default function SuccessModal({
  open,
  title = 'Message sent!',
  message = 'Our team will contact you soon.',
  onClose,
  autoCloseMs = 4000,
}) {
  const [closing, setClosing] = useState(false)
  const closingRef = useRef(false)
  const onCloseRef = useRef(onClose)
  const timerRef = useRef(null)
  const exitRef = useRef(null)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const handleClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    exitRef.current = window.setTimeout(() => {
      closingRef.current = false
      setClosing(false)
      onCloseRef.current?.()
    }, reduced ? 0 : 210)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    closingRef.current = false
    setClosing(false)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)
    if (autoCloseMs > 0) {
      timerRef.current = window.setTimeout(handleClose, autoCloseMs)
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (timerRef.current) window.clearTimeout(timerRef.current)
      if (exitRef.current) window.clearTimeout(exitRef.current)
    }
  }, [open, autoCloseMs, handleClose])

  if (!open) return null

  return createPortal(
    <div
      className={`success-modal-backdrop${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      aria-describedby="success-modal-message"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div className="success-modal-card">
        <button
          type="button"
          className="success-modal-close"
          aria-label="Close popup"
          onClick={handleClose}
        >
          ×
        </button>

        <div className="success-modal-icon" aria-hidden="true">
          <svg viewBox="0 0 52 52" fill="none">
            <circle className="success-circle" cx="26" cy="26" r="23" />
            <path className="success-tick" d="M15.5 26.8 22.8 34 36.8 18.5" />
          </svg>
        </div>

        <h3 id="success-modal-title">{title}</h3>
        <p id="success-modal-message">{message}</p>

        <button type="button" className="success-modal-done" onClick={handleClose}>
          Done
        </button>
      </div>
    </div>,
    document.body
  )
}
