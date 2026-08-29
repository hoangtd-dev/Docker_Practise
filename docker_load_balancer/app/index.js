const express = require('express')
const app = express()

const SERVER_ID = process.env.SERVER_ID || 'unknown'

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Node.js',
    servedBy: SERVER_ID
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok', server: SERVER_ID })
})

app.listen(3000, () => {
  console.log(`App ${SERVER_ID} running on port 3000`)
})