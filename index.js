import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
app.use(morgan('dev'))
app.use(helmet())

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret'

// --- In-memory store (replace with DB) ---
const users = new Map()

// Health
app.get('/health', (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() })
})

// Register
app.post('/api/v1/auth/register', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'email and password required' })
  if (users.has(email)) return res.status(409).json({ error: 'user exists' })
  users.set(email, { email, password })
  res.status(201).json({ message: 'registered' })
})

// Login
app.post('/api/v1/auth/login', (req, res) => {
  const { email, password } = req.body
  const user = users.get(email)
  if (!user || user.password !== password) return res.status(401).json({ error: 'invalid credentials' })
  const token = jwt.sign({ sub: email }, JWT_SECRET, { expiresIn: '1h' })
  res.json({ token })
})

// Auth middleware
function requireAuth(req, res, next) {
  const hdr = req.headers.authorization || ''
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null
  if (!token) return res.status(401).json({ error: 'missing token' })
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
    next()
  } catch {
    return res.status(401).json({ error: 'invalid token' })
  }
}

// Example protected route
app.get('/api/v1/profile', requireAuth, (req, res) => {
  res.json({ email: req.user.sub })
})

app.listen(PORT, () => {
  console.log(`API up on http://localhost:${PORT}`)
})
