// TODO: Implement localStorage-based persistence using JSON.parse / JSON.stringify.
// Use this key for storage:
export const STORAGE_KEY = 'a1_products';

// DONE: return an array of products from localStorage (or [] if none)
export function getAllProducts() {
  const data = localStorage.getItem(STORAGE_KEY)

  if (!data) {
    return []
  }

  try {
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// DONE: persist a product into storage
export function addProduct(product) {
  const products = getAllProducts()
  products.push(product)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

// TODO: remove a product by id and persist
export function removeProduct(id) {
  const products = getAllProducts()
  const updatedProducts = products.filter((p) => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts))
}
