import { Icon } from './Icons'

export function ProductIllustration({ tone, className = '' }) {
  return (
    <div className={`product-art art-${tone} ${className}`} aria-hidden="true">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-device">
        <div className="device-light" />
        <div className="device-display" />
        <div className="device-slots"><i /><i /><i /><i /><i /></div>
        <div className="device-base" />
      </div>
      <span className="art-spark spark-one">✳</span>
      <span className="art-spark spark-two">+</span>
      <span className="art-spark spark-three">·</span>
    </div>
  )
}

export default function ProductCard({ product, onSelect }) {
  return (
    <article className="product-card">
      <button
        className="product-card-action"
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View details for ${product.name}`}
      >
        <ProductIllustration tone={product.tone} />
        <span className="product-card-content">
          <span className="product-card-top">
            <span className="product-index">{product.mark}</span>
            <span className="product-tag">{product.group}</span>
          </span>
          <span className="product-card-title">{product.name}</span>
          <span className="product-card-description">{product.short}</span>
          <span className="product-link">View details <Icon name="arrow" size={17} /></span>
        </span>
      </button>
    </article>
  )
}
