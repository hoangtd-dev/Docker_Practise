const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Node.js',
    servedBy: 'app-server'
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(3000, () => {
  console.log('App running on port 3000')
})