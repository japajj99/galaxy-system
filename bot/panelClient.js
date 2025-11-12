const axios = require('axios')
const PANEL_URL = process.env.PANEL_URL || 'http://localhost:3000'
module.exports = {
  async checkLicenseByGuild(guildId){
    try{
      const res = await axios.get(`${PANEL_URL}/api/licenses/by-guild/${guildId}`)
      return res.data
    }catch(e){
      return null
    }
  }
}
