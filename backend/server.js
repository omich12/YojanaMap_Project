import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5001

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}))

app.use(express.json())

// Main route
app.get('/', (req, res) => {
  res.json({
    message: 'YojanaMap Backend is Running'
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'YojanaMap API is working'
  })
})

// API routes will be added here

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found.'
  })
})

// Handle application errors
app.use((err, req, res, next) => {
  console.error(err.message)

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Invalid JSON request.'
    })
  }

  res.status(500).json({
    message: 'Something went wrong. Please try again.'
  })
})

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB()

    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })

    server.on('error', (error) => {
      console.error('Server error:', error.message)
      process.exit(1)
    })

  } catch (error) {
    console.error('Startup failed:', error.message)
    process.exit(1)
  }
}

startServer()