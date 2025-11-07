const express = require('express')
const router = express.Router()
const authRouter = require('./auth')
const leaveRouter = require('./leave')

module.exports = (app) =>{
    app.use('/api/auth', authRouter)
    app.use('/api/leave', leaveRouter)
}
