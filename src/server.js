import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import connectDatabase from './config/db.js';
import announcementRoutes from './routes/announcementRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (request, response) => {
  response.json({ message: 'Announcement API is running.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/announcements', announcementRoutes);

app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ message: 'Something went wrong on the server.' });
});

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed', error.message);
    process.exit(1);
  });
