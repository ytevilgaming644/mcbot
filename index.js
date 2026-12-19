const mineflayer = require('mineflayer')
const express = require('express')
const app = express()
app.use(express.json())
let bot = null
function createBot() {
  bot = mineflayer.createBot({
    host: 'tester.mcsh.gg',
    port: 25565,
    username: 'PhilosophyBot',
    version: '1.21.11',
    auth: 'offline'
  })
  bot.on('spawn', () => {
    setTimeout(() => {
      bot.chat('/register Rupamsahoo Rupamsahoo')
    }, 2000)
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 120000)
  })
  bot.on('kicked', () => setTimeout(createBot, 5000))
  bot.on('end', () => setTimeout(createBot, 5000))
}
createBot()
app.post('/cmd', (req, res) => {
  bot.chat(req.body.cmd)
  res.send('Ho Gaya!')
})
app.get('/', (req, res) => {
  res.send(`<h1>Bot Panel</h1><input id="c" placeholder="CMD likho"><button onclick="fetch('/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cmd:document.getElementById('c').value})})">Send</button>`)
})
app.listen(3000)
