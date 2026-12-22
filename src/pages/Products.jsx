import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'

export default function ProductsPage() {
  return (
    <main className="catalogue-page">
      <section className="page-hero products-page-hero">
        <div className="hero-grid" />
        <div className="container page-hero-content">
          <span className="eyebrow eyebrow-on-dark">The Otrinee portfolio</span>
          <h1>Products made<br /><em>to make a difference.</em></h1>
          <p>Explore {products.length} product areas across air, water, electronics, medical and mobility.</p>
          <span className="page-hero-index">01 — PRODUCT CATALOGUE</span>
        </div>
      </section>
      <section className="section products-section catalogue-section">
        <div className="container">
          <div className="products-heading-row">
            <div className="section-heading">
              <span className="eyebrow">Explore our solutions</span>
              <h2>Thoughtfully made<br />for what matters.</h2>
              <p>Filter by category or search the catalogue by product name. Select a product to see more details.</p>
            </div>
            <span className="catalogue-total">{products.length} product areas</span>
          </div>
          <ProductGrid />
        </div>
      </section>
    </main>
  )
}
