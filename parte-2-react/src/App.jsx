import { useState } from 'react'
import { useCep } from './hooks/useCep'
import { CepInput } from './components/CepInput'
import { AddressCard } from './components/AddressCard'
import { HistoryList } from './components/HistoryList'
import styles from './App.module.css'

export default function App() {
  const { address, error, loading, history, search, clearHistory } = useCep()
  const [inputCep, setInputCep] = useState('')

  function handleSearch(cep) {
    search(cep)
  }

  function handleHistorySelect(cep) {
    search(cep)
  }

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <header className={styles.header}>
          <div className={styles.logoMark}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>CEP Finder</h1>
            <p className={styles.subtitle}>Consulta de endereços via ViaCEP</p>
          </div>
        </header>

        <section className={styles.searchSection}>
          <CepInput onSearch={handleSearch} loading={loading} />
        </section>

        {error && (
          <div className={styles.errorBox}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        {address && <AddressCard address={address} />}

        {!address && !error && !loading && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <p>Digite um CEP para consultar o endereço</p>
          </div>
        )}

        <HistoryList
          history={history}
          onSelect={handleHistorySelect}
          onClear={clearHistory}
        />
      </main>

      <footer className={styles.footer}>
        Dados fornecidos por{' '}
        <a href="https://viacep.com.br" target="_blank" rel="noopener noreferrer">
          ViaCEP
        </a>
      </footer>
    </div>
  )
}
