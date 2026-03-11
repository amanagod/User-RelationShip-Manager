import app from './app';
import { env } from './config/environment';
import { connectToDatabase } from './config/database';

async function startServer() {
  await connectToDatabase();

  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT} [${env.NODE_ENV}]`);
  });
}

startServer();
