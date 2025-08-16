import React, { useEffect, useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState(null)

  const API_BASE = import.meta.env.VITE_API_BASE || ''

  useEffect(() => {
    fetch(`${API_BASE}/api/hello`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const text = await res.text()
        setMessage(text)
      })
      .catch((err) => {
        console.error(err)
        setError('Could not reach backend. For local dev, start backend on :8080. For prod, set VITE_API_BASE to your backend URL.')
      })
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', margin: '2rem' }}>
      <h1>Home App</h1>
      <p>A basic React frontend talking to a Spring Boot backend.</p>
      <div style={{ padding: '1rem', background: '#f5f5f5', borderRadius: 8 }}>
        <strong>Backend says:</strong>
        <div>{error ? (<span style={{ color: 'crimson' }}>{error}</span>) : message}</div>
      </div>
      <p style={{ marginTop: '2rem', fontSize: 12, color: '#666' }}>
        Tip: Start backend at http://localhost:8080 and run this frontend dev server on http://localhost:5173. For production builds, set VITE_API_BASE to your backend URL.
      </p>
    </div>
  )
}
