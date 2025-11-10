import { Link } from 'react-router-dom'
import { useCart } from '../state/CartContext'

export default function Navbar() {
  const { items } = useCart()
  const count = items.reduce((sum, it) => sum + it.qty, 0)
  return (
    <header className="nav">
      <div className="container inner">
        <Link to="/" className="brand">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h18l-2 12H5L3 3z" stroke="#4f8cff" strokeWidth="1.5"/><circle cx="9" cy="19" r="2" stroke="#00d1b2"/><circle cx="17" cy="19" r="2" stroke="#00d1b2"/></svg>
          <span>Shop</span>
        </Link>
        <nav className="row">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart <span className="badge">{count}</span></Link>
        </nav>
      </div>
    </header>
  )
}
