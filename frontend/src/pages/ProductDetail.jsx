import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../state/CartContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { add } = useCart()

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/products/${id}`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        setProduct(data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  return (
    <section className="section">
      <div className="container">
        {loading ? (
          <div className="muted">Loading…</div>
        ) : !product ? (
          <div className="muted">Product not found</div>
        ) : (
          <article className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:24}}>
            <div className="card"><img src={product.image} alt={product.title} /></div>
            <div>
              <h1 style={{marginTop:0}}>{product.title}</h1>
              <p className="muted">{product.description}</p>
              <div className="row" style={{justifyContent:'space-between'}}>
                <div className="price">${product.price.toFixed(2)}</div>
                <button className="btn" onClick={() => add(product, 1)}>Add to Cart</button>
              </div>
              <hr className="sep" />
              <div className="small">Category: {product.category || 'general'}</div>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}
