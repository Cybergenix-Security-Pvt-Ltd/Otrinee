import { useCallback, useMemo, useState } from 'react'
import { productFilters, products } from '../data/products'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import { Icon } from './Icons'

export default function ProductGrid({ limit }) {
  const [activeFilter, setActiveFilter] = useState('All solutions')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const closeModal = useCallback(() => setSelectedProduct(null), [])
  const showFilters = limit === undefined

  const visibleProducts = useMemo(() => {
    const matchingProducts = products.filter(product => {
      const matchesCategory = activeFilter === 'All solutions' || product.group === activeFilter
      const matchesSearch = product.name.toLowerCase().includes(search.trim().toLowerCase())
      return matchesCategory && matchesSearch
    })
    return limit === undefined ? matchingProducts : matchingProducts.slice(0, limit)
  }, [activeFilter, limit, search])

  return (
    <>
      {showFilters && (
        <div className="catalogue-controls">
          <div className="filter-row" role="group" aria-label="Filter products by category">
            {productFilters.map(filter => (
              <button
                className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
                aria-pressed={activeFilter === filter}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}<span>{filter === 'All solutions' ? products.length : products.filter(product => product.group === filter).length}</span>
              </button>
            ))}
          </div>
          <label className="product-search">
            <Icon name="search" size={17} />
            <span className="visually-hidden">Search products by name</span>
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search products"
            />
          </label>
        </div>
      )}
      <div className="product-grid" aria-live="polite">
        {visibleProducts.map(product => (
          <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
        ))}
      </div>
      {visibleProducts.length === 0 && (
        <p className="catalogue-empty" role="status">No products match your search. Try a different name or category.</p>
      )}
      {selectedProduct && <ProductModal product={selectedProduct} onClose={closeModal} />}
    </>
  )
}
