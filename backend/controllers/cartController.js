const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const formatCartResponse = (cart) => {
  if (!cart || !cart.items.length) {
    return { items: [], totalAmount: 0, totalItems: 0 };
  }

  let totalAmount = 0;
  let totalItems = 0;

  const items = cart.items
    .filter((item) => item.productId)
    .map((item) => {
      const product = item.productId;
      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;
      totalItems += item.quantity;

      return {
        product: {
          _id: product._id,
          name: product.name,
          description: product.description,
          price: product.price,
          image: product.image,
        },
        quantity: item.quantity,
        subtotal,
      };
    });

  return { items, totalAmount, totalItems };
};

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    return res.status(200).json(formatCartResponse(cart));
  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({ message: 'Server error fetching cart.' });
  }
};

// POST /api/cart/add
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }

    const parsedQty = Number(quantity);
    if (!Number.isInteger(parsedQty) || parsedQty < 1) {
      return res.status(400).json({ message: 'Quantity must be a positive integer.' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    let cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      cart = new Cart({ userId: req.userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += parsedQty;
    } else {
      cart.items.push({ productId, quantity: parsedQty });
    }

    await cart.save();
    await cart.populate('items.productId');

    return res.status(200).json({
      message: `${product.name} added to cart.`,
      ...formatCartResponse(cart),
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({ message: 'Server error adding product to cart.' });
  }
};

// PUT /api/cart/update/:productId
const updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }

    const parsedQty = Number(quantity);
    if (!Number.isInteger(parsedQty) || parsedQty < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1.' });
    }

    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found.' });
    }

    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item) {
      return res.status(404).json({ message: 'Product not found in cart.' });
    }

    item.quantity = parsedQty;
    await cart.save();
    await cart.populate('items.productId');

    return res.status(200).json({
      message: 'Cart updated.',
      ...formatCartResponse(cart),
    });
  } catch (error) {
    console.error('Update cart error:', error);
    return res.status(500).json({ message: 'Server error updating cart.' });
  }
};

// DELETE /api/cart/remove/:productId
const removeCartItem = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }

    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found.' });
    }

    cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
    await cart.save();
    await cart.populate('items.productId');

    return res.status(200).json({
      message: 'Product removed from cart.',
      ...formatCartResponse(cart),
    });
  } catch (error) {
    console.error('Remove cart item error:', error);
    return res.status(500).json({ message: 'Server error removing product from cart.' });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeCartItem };
