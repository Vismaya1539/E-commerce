import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../state/CartContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { add } = useCart()

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/products`)
        const data = await res.json()
        setProducts(data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <section className="section">
      <div className="container">
        <h2 style={{marginTop:0}}>Products</h2>
        {loading ? (
          <div className="muted">Loading…</div>
        ) : (
          <div className="grid cards">
            {products.map(p => (
              <article key={p._id} className="card">
                <img src={p.image} alt={p.title} style={{height:160, width:'100%', objectFit:'cover'}} />
                <div className="body">
                  <h3 style={{margin:'6px 0'}}>{p.title}</h3>
                  <div className="price">${p.price.toFixed(2)}</div>
                  <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
                    <Link className="btn ghost" to={`/products/${p._id}`}>View</Link>
                    <button className="btn" onClick={() => add(p, 1)}>Add to Cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
