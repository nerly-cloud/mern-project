import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import itemsRouter from './routes/item.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/items', itemsRouter);
const PORT = process.env.PORT || 4000;
const MONGO=process.env.MONGODB_URI;
mongoose.connect(MONGO)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
    })
    .catch(e => {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);

    });