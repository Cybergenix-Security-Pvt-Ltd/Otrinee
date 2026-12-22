import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import { ProductIllustration } from './ProductCard'

export default function ProductModal({ product, onClose }) {
  const closeButtonRef = useRef(null)
  const closingTimerRef = useRef(null)
  const [isClosing, setIsClosing] = useState(false)
  const handleClose = useCallback(() => {
    if (closingTimerRef.current) return
    setIsClosing(true)
    closingTimerRef.current = window.setTimeout(onClose, 180)
  }, [onClose])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    const closeOnEscape = event => {
      if (event.key === 'Escape') handleClose()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      window.clearTimeout(closingTimerRef.current)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [handleClose])

  return (
    <div
      className={`product-modal-backdrop ${isClosing ? 'is-closing' : ''}`}
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          ref={closeButtonRef}
          className="product-modal-close"
          type="button"
          onClick={handleClose}
          aria-label="Close product details"
        >
          <Icon name="close" size={20} />
        </button>
        <ProductIllustration tone={product.tone} className="modal-product-art" />
        <div className="product-modal-content">
          <span className="eyebrow">{product.group} · {product.mark}</span>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="product-modal-description">{product.description}</p>
          <div className="product-detail-columns">
            <div>
              <h3>Key features</h3>
              <ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <div>
              <h3>Applications</h3>
              <ul>{product.applications.map(application => <li key={application}>{application}</li>)}</ul>
            </div>
          </div>
          {product.specifications?.length > 0 && (
            <div className="product-specifications">
              <h3>Technical specifications</h3>
              <ul>{product.specifications.map(specification => <li key={specification}>{specification}</li>)}</ul>
            </div>
          )}
          <p className="product-modal-note">Technical specifications were not listed in the available company content.</p>
          <Link className="button button-navy" to="/#contact" onClick={handleClose}>
            Enquire about this product <Icon name="arrow" size={17} />
          </Link>
        </div>
      </section>
    </div>
  )
}
