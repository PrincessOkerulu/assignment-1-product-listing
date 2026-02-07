import React from 'react'

export default function ProductItem({ product, onDelete }){
  // TODO: render a Bootstrap card with product details and a Delete button
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div>
            <h5 className="card-title mb-1">{product.name}</h5>
            <div className="text-muted small">
              Stock: {product.stock}
            </div>
          </div>

          <span className="badge text-bg-secondary">
            ${Number(product.price).toFixed(2)}
          </span>
        </div>

        <p className="card-text mt-3 mb-3">
          {product.description}
        </p>

        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(product.id)}
          aria-label={`Delete product ${product.name}`}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

