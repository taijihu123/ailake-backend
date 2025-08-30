import { Router } from 'express';

const router = Router();

// Mock knowledge base data
const knowledgeBases = [
  { id: 1, title: '人工智能基础', description: 'AI基本概念和原理', userId: 1 },
  { id: 2, title: '机器学习实战', description: 'ML算法和应用案例', userId: 1 },
];

// GET /api/knowledge
router.get('/', (req, res) => {
  res.json(knowledgeBases);
});

// GET /api/knowledge/:id
router.get('/:id', (req, res) => {
  const kb = knowledgeBases.find(k => k.id === parseInt(req.params.id));
  if (!kb) {
    return res.status(404).json({ message: 'Knowledge base not found' });
  }
  res.json(kb);
});

// POST /api/knowledge
router.post('/', (req, res) => {
  const { title, description, userId } = req.body;
  const newKb = {
    id: knowledgeBases.length + 1,
    title,
    description,
    userId
  };
  knowledgeBases.push(newKb);
  res.status(201).json(newKb);
});

export default router;
