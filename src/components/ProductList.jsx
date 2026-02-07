import React from 'react'
import ProductItem from './ProductItem'

export default function ProductList({ items, onDelete }){
  // TODO: if items is empty, show "No products available."
  // TODO: otherwise, map items to <ProductItem />
  if (!items || items.length === 0) {
    return (
      <div>
        <h2 className="h5 mb-3">Products</h2>
        <div className="alert alert-secondary">No products available.</div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="h5 mb-3">Products</h2>
      <div className="row g-3">
        {items.map((product) => (
          <div className="col-12 col-md-6" key={product.id}>
            <ProductItem product={product} onDelete={onDelete} />
          </div>
        ))}
      </div>
    </div>
  )
}

