import express from 'express';
import usageRoutes from './routes/usageRoutes.js';

const app = express();
app.use(express.json());

app.use('/api', usageRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});