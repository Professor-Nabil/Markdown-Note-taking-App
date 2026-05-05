import express from 'express';
import noteRoutes from './routes/noteRoutes.js';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/notes', noteRoutes);

const PORT = 3000;
export const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
