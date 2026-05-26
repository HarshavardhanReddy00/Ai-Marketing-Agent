const express = require('express')
const cors = require('cors')

const marketingRoutes = require('./routes/marketingRoutes')

const app = express()

app.use(cors())

app.use(express.json())

app.use('/uploads', express.static('uploads'))

app.use('/api/marketing', marketingRoutes)

app.get('/', (req, res) => {
  res.send('AI Marketing Agent API Running')
})

module.exports = app