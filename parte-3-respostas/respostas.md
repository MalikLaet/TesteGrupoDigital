# Parte 3 — Conhecimentos de Infra, Cloud e Suporte

---

## 1. Diagnóstico: "a internet não funciona"

Sigo uma abordagem em camadas, do mais simples ao mais complexo:

**1. Confirmar o problema**
- Perguntar: é só um site específico ou tudo? É só nesse dispositivo ou em outros também?
- Isso já elimina metade das causas possíveis.

**2. Verificar conectividade local**
- Checar se o dispositivo está conectado ao Wi-Fi ou cabo
- Testar: `ping 8.8.8.8` — se responder, o problema é de DNS, não de rede
- Testar: `ping google.com` — se não responder mas o IP acima respondeu, é falha de DNS

**3. Verificar o roteador/modem**
- Verificar luzes do roteador (WAN/Internet)
- Tentar reiniciar o roteador (desligar, aguardar 30s, ligar)
- Acessar `192.168.0.1` ou `192.168.1.1` para ver o painel do roteador

**4. Verificar configuração de rede no dispositivo**
- O dispositivo recebeu IP? (`ipconfig` no Windows / `ip a` no Linux)
- O gateway padrão está configurado corretamente?

**5. Testar em outro dispositivo**
- Se outro dispositivo funciona → problema isolado no dispositivo original
- Se nenhum dispositivo funciona → problema no roteador ou na operadora

**6. Verificar com a operadora**
- Verificar se há instabilidade na região (site/app da operadora, Downdetector)
- Abrir chamado se necessário

---

## 2. Subindo uma aplicação Node.js na AWS

Para uma aplicação Node.js simples, usaria:

**Opção recomendada: EC2 + PM2 (controle total, custo baixo)**

**Alternativa serverless: Elastic Beanstalk**
- Faz deploy do Node.js automaticamente, sem configurar servidor manualmente
- Bom para quem quer agilidade e não precisa de controle fino da infraestrutura

## 3. O que é uma variável de ambiente e por que não commitar o .env

**O que é:**
Uma variável de ambiente é um valor de configuração definido fora do código da aplicação, no nível do sistema operacional ou do ambiente de execução. A aplicação lê esses valores em tempo de execução.

Exemplos comuns:
```
DATABASE_URL=postgres://user:senha@host:5432/db
API_KEY=sk-abc123...
NODE_ENV=production
PORT=3000
```

**Por que não commitar o `.env` no Git:**

1. **Segurança**: o `.env` contém segredos (senhas, tokens, chaves de API). Uma vez no Git, mesmo que deletado depois, o histórico fica salvo para sempre — qualquer pessoa com acesso ao repositório pode recuperar.

2. **Repositórios públicos**: se o repo for público (GitHub, GitLab), os segredos ficam expostos para o mundo inteiro.

3. **Separação de ambientes**: dev, staging e produção têm configurações diferentes. Commitar o `.env` mistura essas configurações e gera conflitos.

**Boa prática:**
- Adicionar `.env` ao `.gitignore`
- Commitar um `.env.example` com as chaves mas sem os valores reais
- Em produção, usar variáveis de ambiente do próprio serviço (AWS Secrets Manager, variáveis do EC2, GitHub Actions secrets, etc.)

---

## 4. Diferença entre HTTP 401 e 403

| | 401 Unauthorized | 403 Forbidden |
|---|---|---|
| **Significado** | Não autenticado | Não autorizado |
| **Causa** | O servidor não sabe **quem você é** | O servidor sabe quem você é, mas você **não tem permissão** |
| **Analogia** | Tentar entrar num prédio sem crachá | Ter o crachá, mas ele não dá acesso àquela sala |
| **Solução esperada** | Fazer login / enviar credenciais | Solicitar permissão de acesso |

**Exemplo prático:**
- Acessar `/api/admin` sem enviar token → **401**
- Acessar `/api/admin` com token válido de um usuário comum → **403**