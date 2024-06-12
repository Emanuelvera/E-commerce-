import { registerAs } from '@nestjs/config';

export default registerAs('config', () => {
  return {
    mongo: {
      dbName: process.env.MONGODB,
      port: parseInt(process.env.MONGO_PORT, 10),
      password: process.env.MONGO_ROOT_PASS,
      user: process.env.MONGO_ROOT_USER,
      host: process.env.MONGO_HOST,
      connection: process.env.MONGO_CONNECTION,
    },
    apiKey: process.env.API_KEY,
  };
});
