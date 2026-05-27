import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoute.js';
import productRoutes from './routes/productRoute.js';
import connectDB from './config/db.js';

dotenv.config();
const app = express();
app.use(express.json());

app.use(authRoutes);
app.use(productRoutes);

connectDB().then(() => {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`server executing on port ${PORT}`));
});
