import 'dotenv/config'
import express from 'express'
import { connectMongoDB } from './connection.js';
import authRouter from './routes/auth.routes.js'
import eventRouter from './routes/event.routes.js'
import userRouter from './routes/user.routes.js'

const app = express();
const PORT = process.env.PORT || 8000;

connectMongoDB(process.env.DATABASE_URL)
    .then(() => console.log('MONGO DB connected'))

app.use(express.json())

app.get('/', (req, res) => {
    return res.json({ status: 'running...' })
})

app.use('/auth', authRouter)
app.use('/event', eventRouter)
app.use('/user', userRouter)

app.listen(PORT, () => {
    console.log(`server started at PORT: ${PORT}`);
    
})