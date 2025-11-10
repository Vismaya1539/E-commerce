import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Build Your Own…!!</h1>
          <p>
            Create an E‑Commerce Website that enables users to explore products, view product details, and manage a shopping cart.
            Clean, responsive UI with a lightweight backend and basic state management.
          </p>
          <div className="row">
            <Link className="btn" to="/products">Browse Products</Link>
            <a className="btn ghost" href="https://mongodb.com/atlas" target="_blank" rel="noreferrer">Connect MongoDB Atlas</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))'}}>
            <div className="card"><div className="body">
              <h3>Frontend</h3>
              <p className="muted">React + Vite + React Router</p>
            </div></div>
            <div className="card"><div className="body">
              <h3>Backend</h3>
              <p className="muted">Node.js + Express. Optional MongoDB Atlas.</p>
            </div></div>
            <div className="card"><div className="body">
              <h3>Cart</h3>
              <p className="muted">Client‑side cart with add/remove/update/clear.</p>
            </div></div>
          </div>
        </div>
      </section>
    </>
  )
}
