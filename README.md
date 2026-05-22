# Laboratório — Padrões Criacionais

## Alunos
- Bruno
- Deus

## Linguagem utilizada
JavaScript (Node.js)

---

# Padrões utilizados

## Singleton

Utilizado para garantir uma única conexão com o banco de dados durante toda a execução do sistema.

Benefícios:
- evita múltiplas conexões;
- economiza recursos;
- centraliza o acesso ao banco.

---

## Factory Method

Utilizado para criar diferentes formas de pagamento:
- PIX
- Boleto
- Cartão

Benefícios:
- desacoplamento;
- facilidade para adicionar novos pagamentos;
- manutenção simplificada.

---

## Builder

Utilizado para construir pedidos de forma fluente e organizada.

Benefícios:
- código mais legível;
- evita construtores gigantes;
- facilita futuras expansões do objeto Pedido.

---

# Como executar

## Rodar projeto

```bash
node index.js
```