import { useState } from 'react'

// En producción (Render) configura esta variable de entorno en el servicio
// de frontend apuntando a la URL pública de tu backend, por ejemplo:
// VITE_API_URL=https://tu-backend.onrender.com
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function App() {
  const [numero1, setNumero1] = useState('')
  const [numero2, setNumero2] = useState('')
  const [ticket, setTicket] = useState([]) // historial impreso en la cinta
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function calcularSuma(e) {
    e.preventDefault()
    setError('')

    if (numero1 === '' || numero2 === '') {
      setError('Escribe los dos números antes de sumar')
      return
    }

    setCargando(true)
    try {
      const res = await fetch(`${API_URL}/api/sumar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ numero1, numero2 }),
      })

      if (!res.ok) throw new Error('El servidor no pudo calcular la suma')

      const data = await res.json()
      setTicket((prev) => [
        { a: data.numero1, b: data.numero2, r: data.resultado, id: Date.now() },
        ...prev,
      ])
    } catch (err) {
      setError('No se pudo conectar con el servidor. ¿Está corriendo Flask?')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="desk">
      <main className="tape">
        <header className="tape-head">
          <span className="brand">SUMADORA · MOD. 01</span>
          <span className="dots" aria-hidden="true">••••••••••••••••••••••</span>
        </header>

        <form onSubmit={calcularSuma} className="entry">
          <label className="line">
            <span className="line-label">A</span>
            <input
              type="number"
              inputMode="decimal"
              value={numero1}
              onChange={(e) => setNumero1(e.target.value)}
              placeholder="0"
              step="any"
            />
          </label>

          <label className="line">
            <span className="line-label">B</span>
            <input
              type="number"
              inputMode="decimal"
              value={numero2}
              onChange={(e) => setNumero2(e.target.value)}
              placeholder="0"
              step="any"
            />
          </label>

          <button type="submit" className="strike" disabled={cargando}>
            {cargando ? 'CALCULANDO…' : 'SUMAR ='}
          </button>

          {error && <p className="warn">⚠ {error}</p>}
        </form>

        {ticket.length > 0 && (
          <section className="printout" aria-live="polite">
            <span className="dots" aria-hidden="true">••••••••••••••••••••••</span>
            {ticket.map((t) => (
              <div className="row" key={t.id}>
                <span>{t.a} + {t.b}</span>
                <span className="result">{t.r}</span>
              </div>
            ))}
          </section>
        )}

        <div className="tear" aria-hidden="true" />
      </main>
    </div>
  )
}
