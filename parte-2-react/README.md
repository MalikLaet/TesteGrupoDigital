# Parte 2 — CEP Finder (React + Vite)

Aplicação React para consulta de endereços via [ViaCEP](https://viacep.com.br), com histórico de buscas e tratamento de erros.

## Funcionalidades

- 🔍 Busca de endereço por CEP
- 📋 Exibição de logradouro, bairro, cidade e estado
- 🕐 Histórico dos últimos 5 CEPs buscados (salvo no `localStorage`)
- ⚡ Clique em um item do histórico para buscar novamente
- ❌ Tratamento de erros para CEP inválido ou não encontrado
- 📱 Layout responsivo

## Estrutura do projeto

```
parte-2-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css            # Variáveis globais e reset
    ├── App.jsx              # Componente raiz
    ├── App.module.css
    ├── hooks/
    │   └── useCep.js        # Lógica de busca + histórico
    └── components/
        ├── CepInput.jsx     # Campo de input + botão Buscar
        ├── CepInput.module.css
        ├── AddressCard.jsx  # Card com resultado do endereço
        ├── AddressCard.module.css
        ├── HistoryList.jsx  # Lista de buscas recentes
        └── HistoryList.module.css
```

## Como rodar localmente

### Pré-requisitos

- Node.js 18+ instalado

### Passo a passo

```bash
# 1. Entre na pasta do projeto
cd parte-2-react

# 2. Instale as dependências
npm install

# 3. Rode o servidor de desenvolvimento
npm run dev
```

Acesse no browser: **http://localhost:5173**

### Build de produção

```bash
npm run build
npm run preview
```

## API utilizada

**ViaCEP** — `https://viacep.com.br/ws/{CEP}/json/`

Exemplo de resposta:
```json
{
  "cep": "01310-100",
  "logradouro": "Avenida Paulista",
  "bairro": "Bela Vista",
  "localidade": "São Paulo",
  "uf": "SP"
}
```
