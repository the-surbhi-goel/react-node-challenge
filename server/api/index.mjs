import express from 'express';
import starWarsRouter from './starWars.mjs';

const router = express.Router();

router.use('/starWars', starWarsRouter);
router.get('/*', render404);

// module.exports = router;
export default router;

function render404(req, res) {
  res.status(404).json({ error: 'not found' });
}