const express = require('express')
const app = express()
const PORT = process.env.PORT || 5000
const cors = require('cors')
const db = require('./db/config')
const router = require('./router/index')

app.use(cors())
app.use(express.json())
router(app)


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
