import express from 'express';
import cors from 'cors';
import { corsOptions } from './middleware/cors';
import { globalErrorHandler } from './middleware/errorHandler';
import routes from './routes';

const app = express();

app.use(cors(corsOptions));
app.use(express.json({ limit: '10kb' }));

app.get('/', (_req, res) => {
  res.json({ message: 'User Relationship Manager API', version: '2.0.0' });
});

app.use('/api', routes);

app.use(globalErrorHandler);

export default app;
