const express = require('express')
const session = require('express-session')
const { createClient } = require('redis')
const RedisStore = require('connect-redis').default

const app = express()
const SERVER_ID = process.env.SERVER_ID || 'unknown'

const redisClient = createClient({
  url: `redis://redis:6379`
})

redisClient.connect().catch(console.error)

app.use(session({
  store: new RedisStore({ client: redisClient }),
  secret: 'my-secret',
  resave: false,
  saveUninitialized: false
}))

app.post('/login', (req, res) => {
  req.session.user = 'Alice'
  req.session.loginServer = SERVER_ID
  res.json({
    message: 'Logged in',
    sessionSavedOn: SERVER_ID
  })
})

app.get('/me', (req, res) => {
  if (req.session.user) {
    res.json({
      user: req.session.user,
      sessionSavedOn: req.session.loginServer,
      handledBy: SERVER_ID
    })
  } else {
    res.status(401).json({
      error: 'Not logged in',
      handledBy: SERVER_ID
    })
  }
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok', server: SERVER_ID })
})

app.listen(3000, () => {
  console.log(`App ${SERVER_ID} running on port 3000`)
})