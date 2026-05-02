import express from 'express';
import swaggerUi from 'swagger-ui-express';
import usageRoutes from './routes/usageRoutes.js';
import { swaggerSpec } from './config/swagger.js';

const app = express();
app.use(express.json());

app.use('/api', usageRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = Number(process.env.PORT ?? 3000);
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Kill the existing process and try again.`);
    } else {
        console.error('Server error:', err);
    }
    process.exit(1);
});
