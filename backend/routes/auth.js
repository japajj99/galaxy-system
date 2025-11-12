const express = require('express')
const router = express.Router()
router.get('/discord', (req,res)=>{
  const clientId = process.env.DISCORD_CLIENT_ID
  const redirect = encodeURIComponent(process.env.FRONTEND_URL + '/auth/callback')
  const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirect}&response_type=code&scope=identify%20guilds`
  res.redirect(url)
})
module.exports = router
