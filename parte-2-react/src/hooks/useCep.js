import { useState, useCallback } from 'react'

const HISTORY_KEY = 'cep_history'
const MAX_HISTORY = 5

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []
  } catch {
    return []
  }
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function useCep() {
  const [address, setAddress] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState(loadHistory)

  const search = useCallback(async (cep) => {
    const cleanCep = cep.replace(/\D/g, '')

    if (cleanCep.length !== 8) {
      setError('CEP deve ter 8 dígitos.')
      setAddress(null)
      return
    }

    setLoading(true)
    setError(null)
    setAddress(null)

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)

      if (!res.ok) throw new Error('Erro na requisição.')

      const data = await res.json()

      if (data.erro) {
        setError('CEP não encontrado. Verifique e tente novamente.')
        setLoading(false)
        return
      }

      setAddress(data)

      setHistory((prev) => {
        const filtered = prev.filter((item) => item.cep !== data.cep)
        const updated = [data, ...filtered].slice(0, MAX_HISTORY)
        saveHistory(updated)
        return updated
      })
    } catch {
      setError('Não foi possível consultar o CEP. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem(HISTORY_KEY)
  }, [])

  return { address, error, loading, history, search, clearHistory }
}
