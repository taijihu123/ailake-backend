import { Router } from 'express';

const router = Router();

// Mock transaction data
const transactions = [
  { id: 1, type: 'Sent', symbol: 'BTC', date: '4月8日', amount: '-BTC 0.085', value: '$532.38', isPositive: false },
  { id: 2, type: 'Bought', symbol: 'XRP', date: '4月8日', amount: '+XRP 20.12', value: '$33.66', isPositive: true },
  { id: 3, type: 'Sent', symbol: 'ETH', date: '3月29日', amount: '-ETH 0.091', value: '$201.52', isPositive: false },
];

// GET /api/transactions
router.get('/', (req, res) => {
  res.json(transactions);
});

// GET /api/transactions/:id
router.get('/:id', (req, res) => {
  const transaction = transactions.find(t => t.id === parseInt(req.params.id));
  if (!transaction) {
    return res.status(404).json({ message: 'Transaction not found' });
  }
  res.json(transaction);
});

export default router;
