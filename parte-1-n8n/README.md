# Parte 1 — Automação N8N: Discord Webhook Notifier

## Visão Geral

Workflow que recebe uma requisição via Webhook e envia uma notificação formatada para um canal do Discord.

```
[Webhook Trigger] ──► [HTTP Request → Discord]
```

## Como importar o workflow

1. Abra seu N8N (local ou cloud)
2. Vá em **Workflows → Import from file**
3. Selecione o arquivo `workflow.json`
4. Clique em **Activate** para ativar o workflow

## Como testar

### URL do Webhook
Após ativar, o N8N vai gerar uma URL no formato:
```
http://localhost:5678/webhook/discord-notifier
```
> Em produção, substitua `localhost:5678` pela URL do seu N8N.

---

### Opção 1 — cURL

```bash
curl -X POST http://localhost:5678/webhook/discord-notifier \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Malik",
    "mensagem": "Olá, esse é um teste!"
  }'
```

### Opção 2 — Postman / Insomnia

- **Method:** `POST`
- **URL:** `http://localhost:5678/webhook/discord-notifier`
- **Body (JSON):**
```json
{
  "nome": "Malik",
  "mensagem": "Olá, esse é um teste!"
}
```

---

## Resultado esperado

Após o disparo, a seguinte mensagem aparece no canal do Discord:

```
📩 Nova mensagem de Malik: Olá, esse é um teste!
```

## Estrutura dos nós

| Nó | Tipo | Função |
|---|---|---|
| `Webhook` | `n8n-nodes-base.webhook` | Recebe POST com `nome` e `mensagem` |
| `Enviar para Discord` | `n8n-nodes-base.httpRequest` | Envia POST para o webhook do Discord com a mensagem formatada |

## Observações

- O campo `Content-Type: application/json` é enviado no header para garantir compatibilidade com a API do Discord.
- A mensagem usa expressões N8N (`{{ $json.body.nome }}`) para interpolar os dados recebidos.
- O workflow pode ser testado também via **Test Webhook** diretamente no editor do N8N antes de ativar.
