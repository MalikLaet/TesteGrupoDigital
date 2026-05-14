import styles from './HistoryList.module.css'

export function HistoryList({ history, onSelect, onClear }) {
  if (history.length === 0) return null

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="12 8 12 12 14 14"/><path d="M3.05 11a9 9 0 1 0 .5-4.5"/>
            <polyline points="3 3 3 7 7 7"/>
          </svg>
          Buscas recentes
        </span>
        <button className={styles.clearBtn} onClick={onClear}>Limpar</button>
      </div>
      <div className={styles.list}>
        {history.map((item, index) => (
          <button
            key={item.cep}
            className={styles.item}
            onClick={() => onSelect(item.cep)}
            style={{ animationDelay: `${index * 0.06}s` }}
          >
            <span className={styles.itemCep}>{item.cep}</span>
            <span className={styles.itemAddress}>
              {[item.logradouro, item.bairro, item.localidade, item.uf]
                .filter(Boolean)
                .join(', ')}
            </span>
            <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
