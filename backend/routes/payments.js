const express = require('express')
const router = express.Router()
const mp = require('../services/mercadopago')
const License = require('../models/BotLicense')
const generateKey = require('../utils/generateKey')
router.post('/create', async (req,res)=>{
  try{
    const { userId, planId, amount, botType, provider='mercadopago' } = req.body
    const licenseKey = generateKey()
    const license = await License.create({ userId, planId, botType, licenseKey, provider })
    const payment = await mp.createPixPayment({ amount, external_reference: license._id.toString() })
    // save provider id if available
    license.provider_payment_id = payment.id || payment.body?.id || null
    await license.save()
    res.json({ license, payment: payment.body || payment })
  }catch(e){ console.error(e); res.status(500).send('error') }
})
module.exports = router
