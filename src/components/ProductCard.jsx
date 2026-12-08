import { Icon } from './Icons'

function ProductIllustration({ tone }) {
  return (
    <div className={`product-art art-${tone}`} aria-hidden="true">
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

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <ProductIllustration tone={product.tone} />
      <div className="product-card-content">
        <div className="product-card-top"><span className="product-index">{product.mark}</span><span className="product-tag">{product.group}</span></div>
        <h3>{product.name}</h3>
        <p>{product.short}</p>
        <a href="#contact" className="product-link" aria-label={`Enquire about ${product.name}`}>
          Explore solution <Icon name="arrow" size={17} />
        </a>
      </div>
    </article>
  )
}
