import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '1rem', maxWidth: 960, margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<div>Not Found. <Link to="/">Go home</Link></div>} />
        </Routes>
      </main>
    </div>
  )
}
