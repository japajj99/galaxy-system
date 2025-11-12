const express = require('express')
const router = express.Router()
const License = require('../models/BotLicense')
const panelBroker = require('../services/panelBroker')
router.post('/mercadopago', async (req,res)=>{
  const body = req.body
  const external_reference = body?.data?.id || body?.external_reference || body?.id || req.query['external_reference']
  if(!external_reference) return res.status(400).send('no reference')
  try{
    const license = await License.findById(external_reference)
    if(!license) return res.status(404).send('not found')
    license.active = true
    await license.save()
    await panelBroker.notifyLicenseActivated(license)
    res.status(200).send('ok')
  }catch(e){ console.error(e); res.status(500).send('err') }
})
module.exports = router
