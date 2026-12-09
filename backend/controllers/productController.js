const Product = require('../models/Product');

// GET /api/products
const getProducts = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? { name: { $regex: search.trim(), $options: 'i' } }
      : {};

    const products = await Product.find(filter).sort({ name: 1 });
    return res.status(200).json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({ message: 'Server error fetching products.' });
  }
};

module.exports = { getProducts };
