import { Router } from 'express';
import healthRouter from './health';

const router = Router();

router.use('/health', healthRouter);

router.get('/', (req, res) => {
  res.json({
    message: 'API is working!',
    timestamp: new Date().toISOString(),
  });
});

export default router;
