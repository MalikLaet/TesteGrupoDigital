import { useState } from 'react'
import styles from './CepInput.module.css'

function formatCep(value) {
  const digits = value.replace(/\D/g, '').slice(0, 8)
  if (digits.length > 5) return `${digits.slice(0, 5)}-${digits.slice(5)}`
  return digits
}

export function CepInput({ onSearch, loading }) {
  const [value, setValue] = useState('')

  function handleChange(e) {
    setValue(formatCep(e.target.value))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!loading) onSearch(value)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit(e)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputWrapper}>
        <span className={styles.icon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </span>
        <input
          className={styles.input}
          type="text"
          placeholder="00000-000"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          inputMode="numeric"
          maxLength={9}
          autoFocus
        />
      </div>
      <button
        className={styles.button}
        type="submit"
        disabled={loading || value.replace(/\D/g, '').length < 8}
      >
        {loading ? (
          <span className={styles.spinner} />
        ) : (
          <>
            <span>Buscar</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </>
        )}
      </button>
    </form>
  )
}
