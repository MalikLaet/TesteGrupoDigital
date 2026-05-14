import styles from './AddressCard.module.css'

const FIELD_ICONS = {
  logradouro: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  bairro: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  cidade: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    </svg>
  ),
  estado: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
}

export function AddressCard({ address }) {
  const fields = [
    { key: 'logradouro', label: 'Logradouro', value: address.logradouro || '—' },
    { key: 'bairro', label: 'Bairro', value: address.bairro || '—' },
    { key: 'cidade', label: 'Cidade', value: address.localidade || '—' },
    { key: 'estado', label: 'Estado', value: address.uf || '—' },
  ]

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.badge}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Endereço encontrado
        </div>
        <span className={styles.cep}>{address.cep}</span>
      </div>

      <div className={styles.grid}>
        {fields.map(({ key, label, value }) => (
          <div key={key} className={styles.field}>
            <div className={styles.fieldLabel}>
              {FIELD_ICONS[key]}
              {label}
            </div>
            <div className={styles.fieldValue}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
