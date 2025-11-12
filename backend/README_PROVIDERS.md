# Integração com múltiplos provedores Pix
Este projeto inclui placeholders para integração com:
- Mercado Pago (mp)
- Gerencianet (gn)
- Outros: PicPay, Pagar.me etc (adicionar serviço)

Para cada provedor, configure variáveis em backend/.env e implemente serviços em backend/services/.
Não esqueça de configurar webhooks no painel do provedor com a URL /api/webhook/{provider}.
