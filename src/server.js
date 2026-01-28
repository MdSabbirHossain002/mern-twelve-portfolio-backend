import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './configs/database.config.js';

import userRoutes from './routes/user.routes.js';
import blogRoutes from './routes/blog.routes.js';
dotenv.config();

const PORT = process.env.PORT || 8000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/blogs", blogRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});