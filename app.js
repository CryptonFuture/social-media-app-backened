import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import AuthRoutes from './routes/Auth/AuthRoutes.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(bodyParser.json({ limit: '1gb' }))
app.use(bodyParser.urlencoded({ extended: true, limit: '1gb' }))

app.use('/api/user', AuthRoutes)

app.get('/', () => {
    console.log('Services is working');

})

export { app }

