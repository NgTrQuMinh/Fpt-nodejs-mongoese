import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import Router from './router/index.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1', Router);

export default app;