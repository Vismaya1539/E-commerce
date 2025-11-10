import { Router } from 'express';
import Product from '../models/Product.js';
import { sampleProducts } from '../data/sampleProducts.js';

const router = Router();

function useDb() {
  return !!process.env.MONGODB_URI;
}

// GET /api/products
router.get('/', async (req, res) => {
  try {
    if (useDb()) {
      const items = await Product.find({}).lean();
      return res.json(items);
    }
    return res.json(sampleProducts);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (useDb()) {
      const item = await Product.findById(id).lean();
      if (!item) return res.status(404).json({ error: 'Not found' });
      return res.json(item);
    }
    const item = sampleProducts.find((p) => p._id === id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch product' });
  }
});

export default router;
