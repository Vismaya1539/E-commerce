import { useCart } from '../state/CartContext'

export default function Cart() {
  const { items, remove, updateQty, clear } = useCart()
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0)

  return (
    <section className="section">
      <div className="container">
        <h2 style={{marginTop:0}}>Your Cart</h2>
        {!items.length ? (
          <div className="muted">Cart is empty.</div>
        ) : (
          <div className="card">
            <div className="body">
              {items.map(it => (
                <div key={it._id} className="row" style={{justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #1f2a3a'}}>
                  <div className="row" style={{alignItems:'center', gap:12}}>
                    <img src={it.image} alt={it.title} style={{width:80, height:60, objectFit:'cover', borderRadius:8}} />
                    <div>
                      <div style={{fontWeight:700}}>{it.title}</div>
                      <div className="small">${it.price.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="row">
                    <input className="input" type="number" min="1" value={it.qty} onChange={e => updateQty(it._id, Number(e.target.value))} />
                    <button className="btn ghost" onClick={() => remove(it._id)}>Remove</button>
                  </div>
                </div>
              ))}
              <div className="row" style={{justifyContent:'space-between', paddingTop:12}}>
                <button className="btn ghost" onClick={clear}>Clear Cart</button>
                <div className="total">Total: <span>${total.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
