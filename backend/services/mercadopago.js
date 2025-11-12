const mercadopago = require('mercadopago')
mercadopago.configurations.setAccessToken(process.env.MP_ACCESS_TOKEN || '')
module.exports = {
  async createPixPayment({ amount, external_reference }){
    const paymentData = {
      transaction_amount: amount,
      payment_method_id: 'pix',
      description: 'Galaxy System - Compra',
      external_reference,
      payer: { email: 'cliente@exemplo.com' }
    }
    const res = await mercadopago.payment.create(paymentData)
    return res
  }
}
