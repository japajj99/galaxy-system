const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  userId: String,
  planId: String,
  botType: String,
  licenseKey: { type: String, unique:true },
  guildId: String,
  provider: String,
  provider_payment_id: String,
  active: { type:Boolean, default:false },
  createdAt: { type:Date, default: Date.now },
  expiresAt: Date
})
module.exports = mongoose.model('BotLicense', schema)
