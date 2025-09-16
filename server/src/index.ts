import dotenv from 'dotenv'
dotenv.config()

import express, { Request, Response, NextFunction } from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import authRouter from './routes/auth'
import dashboardRouter from './routes/dashboardStats';
import promoRouter from './routes/promo'
import analyticsRouter from './routes/analytics'
import projectsOrdersRouter from './routes/projectsOrders'
import authorsRouter from './routes/author'
import walletRouter from "./routes/wallet";
import billingRouter from "./routes/billing";
import profileRouter from "./routes/profile";

const app = express()
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

// 1) JSON-парсер для body
app.use(express.json())

// 2) Cookie-парсер (если вы его используете)
app.use(cookieParser())

// 3) CORS с конкретным origin и credentials: true
app.use(cors({
  origin: CLIENT_URL,
  credentials: true,
  methods: ['GET','POST','PUT', 'PATCH', 'DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}))

app.get('/', (_req: Request, res: Response) => {
  res.send('✅ API is running')
})

// 4) Монтируем роуты
app.use("/api", billingRouter);
app.use('/api', walletRouter);
app.use('/api/auth', authRouter)
app.use('/api/dashboard', dashboardRouter);
app.use("/api/dashboard", promoRouter);
app.use("/api/dashboard", analyticsRouter);
app.use("/api/dashboard", projectsOrdersRouter);
app.use("/api/dashboard", authorsRouter);
app.use("/api", profileRouter);



app.use((
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server Error' })
})

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    console.log('✅ MongoDB connected')
    const port = process.env.PORT || 4004
    app.listen(port, () => {
      console.log(`🚀 Server listening on port ${port}`)
    })
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err)
    process.exit(1)
  })
