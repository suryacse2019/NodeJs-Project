import express from 'express';
import userRoutes from './routes/user.routes.js';

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());
app.use('/api/users', userRoutes);

app.listen(PORT, () =>
  console.log(`Server running on PORT: ${PORT}`)
);
