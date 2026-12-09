require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Classic Terracotta Pot',
    description:
      'Breathable, kiln-fired terracotta pot that keeps soil aerated and roots healthy for indoor and patio plants.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Minimal White Ceramic Pot',
    description:
      'Matte-glazed white ceramic planter with a clean cylindrical silhouette, ideal for modern living spaces.',
    price: 499,
    image:
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sage Green Planter',
    description:
      'Soothing sage green stoneware pot with a matching drainage saucer, crafted for lush foliage.',
    price: 599,
    image:
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Hanging Flowerpot',
    description:
      'Lightweight suspended planter with woven cotton cords, perfect for trailing pothos and ferns.',
    price: 399,
    image:
      'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Bamboo Style Planter',
    description:
      'Warm natural bamboo-textured pot that brings organic warmth to desks, shelves, and sunrooms.',
    price: 699,
    image:
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Modern Black Ceramic Pot',
    description:
      'Sleek charcoal-black ceramic planter that makes vibrant green leaves pop in any room.',
    price: 549,
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Rustic Clay Pot',
    description:
      'Hand-finished earthy clay pot with subtle texture, suited for succulents, herbs, and cacti.',
    price: 349,
    image:
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Marble Finish Planter',
    description:
      'Polished marble-veined ceramic pot that adds a refined, timeless accent to tabletops.',
    price: 799,
    image:
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Pastel Pink Flowerpot',
    description:
      'Soft blush-pink ceramic pot with a smooth satin glaze, bringing gentle color to sunny windowsills.',
    price: 449,
    image:
      'https://images.unsplash.com/photo-1491147334573-44cbb4602074?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Decorative Wooden Planter',
    description:
      'Sturdy Acacia-toned wooden planter box with an inner liner, designed for statement indoor plants.',
    price: 899,
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${inserted.length} products successfully.`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
