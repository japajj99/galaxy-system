require('dotenv').config()
const { Client, GatewayIntentBits } = require('discord.js')
const panel = require('./panelClient')
const client = new Client({ intents: [ GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent ] })
client.once('ready', ()=> console.log('Bot online as', client.user?.tag))
client.on('guildCreate', async (guild)=>{
  console.log('Joined guild', guild.id)
  const license = await panel.checkLicenseByGuild(guild.id)
  if(license && license.active) console.log('Guild has active license:', license.licenseKey)
  else console.log('Guild has no active license or not bound yet')
})
client.on('messageCreate', message =>{
  if(message.author.bot) return
  if(message.content === '!ping') message.reply('Pong!')
})
client.login(process.env.BOT_TOKEN)
