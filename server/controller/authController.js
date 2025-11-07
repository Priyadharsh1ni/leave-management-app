const db = require('../db/config')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const authController = {
    login : async(req, res, next) =>{
        try{
            const {email, password} = req.body
            
            if(!email || !password){
                return res.status(400).json({message: 'Email and password are required'})
            }

            const users = await db('users').where({email})
            
            if(users.length === 0){
                return res.status(401).json({message: 'Invalid email or password'})
            }

            const user = users[0]
            const isPasswordValid = await bcrypt.compare(password, user.password)
            
            if(!isPasswordValid){
                return res.status(401).json({message: 'Invalid email or password'})
            }

            const token = jwt.sign({id: user.id, email: user.email, role: user.role}, 'aa-bb-cc', {expiresIn: '1h'})
            
            res.status(200).json({
                message: 'Login successful',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role
                }
            })

        }catch(err){
            console.log("🚀 ~ login error:", err)
            res.status(500).json({message: 'Server error during login'})
        }
    },

    register: async(req, res, next) => {
        try{
            const {email, password, role} = req.body
            
            if(!email || !password){
                return res.status(400).json({message: 'Email and password are required'})
            }
            const userRole = role === 1 ? 1 : 0

            const existingUser = await db('users').where({email})
            if(existingUser.length > 0){
                return res.status(409).json({message: 'User already exists'})
            }

            const hashedPassword = await bcrypt.hash(password, 10)
            const [userId] = await db('users').insert({
                email: email, 
                password: hashedPassword, 
                created_at: new Date(), 
                updated_at: new Date(), 
                name: email.split('@')[0],
                role: userRole
            })

            const token = jwt.sign({id: userId, email, role: userRole}, 'aa-bb-cc', {expiresIn: '1h'})

            res.status(201).json({
                message: 'Registration successful',
                token,
                user: {
                    id: userId,
                    email,
                    name: email.split('@')[0],
                    role: userRole
                }
            })
         }catch(err){
            console.log("🚀 ~ register error:", err)
            res.status(500).json({message: 'Server error during registration'})
         }
    },

}

module.exports = authController