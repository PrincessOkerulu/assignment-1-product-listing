import React, { useState } from 'react'


// TODO: Use useState to manage a model with fields:
// { name: '', price: '', stock: '', description: '' }
// TODO: Create a validate() that sets an errors object and returns boolean:
// - All fields required
// - price: number with up to 2 decimals, >= 0
// - stock: non-negative integer
// TODO: On submit: console.log the model; if valid, call onSubmit(normalizedData)

export default function ProductForm({ onSubmit }){
  // const [model, setModel] = ...
  // const [errors, setErrors] = ...
  const [model, setModel] = useState({
    name: '',
    price: '',
    stock: '',
    description: '',
  })

  const [errors, setErrors] = useState({})

  
    // console.log('Submitting:', model)
    // if (!validate()) return
    // onSubmit({ name: ..., price: Number(...), stock: Number(...), description: ... })
    function handleChange(fieldName, value) {
    setModel((previous) => ({
      ...previous,
      [fieldName]: value,
    }))
  }

  function validate() {
    const nextErrors = {}

    // Name
    if (model.name.trim() === '') {
      nextErrors.name = 'Product name is required.'
    }

    // Description
    if (model.description.trim() === '') {
      nextErrors.description = 'Description is required.'
    }

    // Price
    if (model.price.trim() === '') {
      nextErrors.price = 'Price is required.'
    } else {
      const priceNumber = Number(model.price)
      if (Number.isNaN(priceNumber)) {
        nextErrors.price = 'Price must be a valid number.'
      } else if (priceNumber < 0) {
        nextErrors.price = 'Price must be zero or greater.'
      } else if (!Number.isInteger(priceNumber * 100)) {
        nextErrors.price = 'Price can have up to two decimal places.'
      }
    }

    // Stock
    if (model.stock.trim() === '') {
      nextErrors.stock = 'Stock is required.'
    } else {
      const stockNumber = Number(model.stock)
      if (Number.isNaN(stockNumber)) {
        nextErrors.stock = 'Stock must be a valid number.'
      } else if (!Number.isInteger(stockNumber)) {
        nextErrors.stock = 'Stock must be a whole number.'
      } else if (stockNumber < 0) {
        nextErrors.stock = 'Stock must be zero or greater.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    const normalizedData = {
      name: model.name.trim(),
      price: Number(model.price),
      stock: Number(model.stock),
      description: model.description.trim(),
    }

    console.log('Submitting:', normalizedData)

    const isValid = validate()
    if (!isValid) return

    onSubmit(normalizedData)

    setModel({
      name: '',
      price: '',
      stock: '',
      description: '',
    })
    setErrors({})
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>
      <div className="col-md-6">
        <label className="form-label">Product Name</label>
        <input
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          value={model.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
        {errors.name ? <div className="invalid-feedback">{errors.name}</div> : null}
      </div>

      <div className="col-md-3">
        <label className="form-label">Price</label>
        <input
          className={`form-control ${errors.price ? 'is-invalid' : ''}`}
          value={model.price}
          onChange={(e) => handleChange('price', e.target.value)}
          placeholder="12.34"
        />
        {errors.price ? <div className="invalid-feedback">{errors.price}</div> : null}
        <div className="form-text">Format: 12.34</div>
      </div>

      <div className="col-md-3">
        <label className="form-label">Stock</label>
        <input
          className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
          value={model.stock}
          onChange={(e) => handleChange('stock', e.target.value)}
          placeholder="0"
        />
        {errors.stock ? <div className="invalid-feedback">{errors.stock}</div> : null}
      </div>

      <div className="col-12">
        <label className="form-label">Description</label>
        <textarea
          className={`form-control ${errors.description ? 'is-invalid' : ''}`}
          rows="3"
          value={model.description}
          onChange={(e) => handleChange('description', e.target.value)}
        ></textarea>
        {errors.description ? (
          <div className="invalid-feedback">{errors.description}</div>
        ) : null}
      </div>

      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          Save Product
        </button>
      </div>
    </form>
  )
}