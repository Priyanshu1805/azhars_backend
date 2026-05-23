require('dotenv').config();
const mongoose = require('mongoose');
const Collection = require('./models/Collection');
const Rug = require('./models/Rug');

const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    // Clear existing data
    await Collection.deleteMany({});
    await Rug.deleteMany({});
    console.log('Cleared existing data');

    // Add Collections
    const c1 = await Collection.create({ name: 'Persian Masterpieces', slug: 'persian-masterpieces', description: 'Exquisite hand-knotted rugs from Persia.', featured: true });
    const c2 = await Collection.create({ name: 'Modern Abstracts', slug: 'modern-abstracts', description: 'Contemporary designs for modern homes.', featured: true });
    const c3 = await Collection.create({ name: 'Antique Collection', slug: 'antique-collection', description: 'Rare and museum-quality rugs.', featured: false });
    
    console.log('Added collections');

    // Add Rugs
    await Rug.create({
      name: 'Tabriz Mahi Silk Blend',
      sku: 'TBZ-001',
      collection: c1._id,
      origin: 'Persia',
      size: { width: 8, length: 10, unit: 'ft' },
      material: ['Wool', 'Silk'],
      colors: ['Navy', 'Gold', 'Ivory'],
      price: 4500,
      images: ['https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&q=80&w=800'],
      badges: ['Hand Knotted', '100% Silk'],
      description: 'A stunning Tabriz rug featuring the traditional Mahi (fish) design with silk highlights.',
      inStock: true,
      featured: true,
      rating: 5,
      numReviews: 12
    });

    await Rug.create({
      name: 'Isfahan Royal Medallion',
      sku: 'ISF-002',
      collection: c1._id,
      origin: 'Persia',
      size: { width: 6, length: 9, unit: 'ft' },
      material: ['Silk', 'Wool'],
      colors: ['Crimson', 'Blue', 'Beige'],
      price: 6200,
      salePrice: 5800,
      images: ['https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=800'],
      badges: ['Museum Quality'],
      description: 'An exceptional Isfahan rug with a highly detailed central medallion and floral borders.',
      inStock: true,
      featured: true,
      rating: 4.8,
      numReviews: 8
    });

    await Rug.create({
      name: 'Contemporary Silver Wave',
      sku: 'MOD-003',
      collection: c2._id,
      origin: 'Contemporary',
      size: { width: 9, length: 12, unit: 'ft' },
      material: ['Wool', 'Silk'],
      colors: ['Silver', 'Charcoal', 'White'],
      price: 3200,
      images: ['https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&q=80&w=800'],
      badges: ['New Arrival'],
      description: 'A modern rug featuring abstract wave patterns in subtle metallic tones.',
      inStock: true,
      featured: false,
      rating: 4.5,
      numReviews: 4
    });

    console.log('Added rugs');

    process.exit(0);
  })
  .catch(err => {
    console.error('Error seeding data:', err);
    process.exit(1);
  });
