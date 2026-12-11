import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.send('YojanaMap Backend is Running')
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'YojanaMap API is working'
  })
})

const PORT = process.env.PORT || 5001

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

server.on('error', (error) => {
  console.error('Server error:', error.message)
  process.exit(1)
})