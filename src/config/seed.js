require('dotenv').config();
const mongoose = require('mongoose');
const Product  = require('../models/Product');
const { Collection, User, Testimonial } = require('../models');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/azhars-rugs';

const seedData = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    Product.deleteMany(), Collection.deleteMany(),
    Testimonial.deleteMany(), User.deleteMany(),
  ]);
  console.log('Cleared existing data');

  // Collections
  const collections = await Collection.insertMany([
    { name: 'Silk Master Collection', slug: 'silk-master',     order: 1 },
    { name: 'Jewels of Persia',        slug: 'jewels-of-persia', order: 2 },
    { name: 'Bokhara Rugs',            slug: 'bokhara',          order: 3 },
    { name: 'Kazak / Khyber / Gabeh',  slug: 'kazak',            order: 4 },
    { name: 'Antique Tribal Rugs',     slug: 'antique-tribal',   order: 5 },
    { name: 'Museum Persian Rugs',     slug: 'museum',           order: 6 },
    { name: 'Palace Rugs',             slug: 'palace',           order: 7 },
    { name: 'Kilim Collection',        slug: 'kilim',            order: 8 },
    { name: 'Oceanic Rugs',            slug: 'oceanic',          order: 9 },
    { name: 'Contemporary / Modern',   slug: 'contemporary',     order: 10 },
  ]);

  const [silk, persia, , kazak, , museum, , , oceanic, modern] = collections;

  // Products
  await Product.insertMany([
    {
      name: '10×13 Kazak Wool Rug', sku: '539786',
      collection: kazak._id, origin: 'Caucasus',
      material: ['Wool'], technique: 'Hand Knotted',
      size: { width: 10, length: 13, label: "10' × 13'" },
      colors: ['Red', 'Multi'],
      price: 80475, salePrice: 40237,
      badges: ['Hand Knotted', 'Museum Quality'],
      isFeatured: true, isNewArrival: false,
    },
    {
      name: "8'×11' Nain Persian Rug", sku: '538171',
      collection: persia._id, origin: 'Isfahan, Persia',
      material: ['Wool', 'Silk'], technique: 'Hand Knotted',
      size: { width: 8, length: 11, label: "8' × 11'" },
      colors: ['Blue', 'Ivory'],
      price: 17500, salePrice: 8750,
      badges: ['Hand Knotted', '100% Silk'],
      isFeatured: true, isNewArrival: false,
    },
    {
      name: "4'×5' Isphahan Rug", sku: '538236',
      collection: museum._id, origin: 'Isfahan, Persia',
      material: ['Silk'], technique: 'Hand Knotted',
      size: { width: 4, length: 5, label: "4' × 5'" },
      colors: ['Red', 'Blue'],
      price: 17960, salePrice: 8980,
      badges: ['100% Silk', 'Museum Quality', 'Antique'],
      isFeatured: true, isNewArrival: false,
    },
    {
      name: "12'×15' Sky Blue Oceanic Rug", sku: '539241',
      collection: oceanic._id, origin: 'Contemporary',
      material: ['Wool'], technique: 'Hand Knotted',
      size: { width: 12, length: 15, label: "12' × 15'" },
      colors: ['Blue'],
      price: 16969, salePrice: 8484,
      badges: ['Hand Knotted'],
      isFeatured: true, isNewArrival: true,
    },
    {
      name: "9'×12' Grey/Multi Nature Rug", sku: '539663',
      collection: modern._id, origin: 'Contemporary',
      material: ['Wool'], technique: 'Hand Knotted',
      size: { width: 9, length: 12, label: "9' × 12'" },
      colors: ['Grey', 'Multi'],
      price: 11990, salePrice: 5995,
      badges: ['Hand Knotted'],
      isFeatured: false, isNewArrival: true,
    },
    {
      name: "Qum Silk Rug 6'×9'", sku: '539100',
      collection: silk._id, origin: 'Qum, Persia',
      material: ['Silk'], technique: 'Hand Knotted',
      size: { width: 6, length: 9, label: "6' × 9'" },
      colors: ['Ivory', 'Gold'],
      price: 45000, salePrice: 22500,
      badges: ['100% Silk', 'Museum Quality'],
      isFeatured: true, isNewArrival: false,
    },
  ]);

  // Testimonials
  await Testimonial.insertMany([
    { author: 'Robert Jackson', rating: 5, content: 'The rug looks better than I can remember after 15 years! Extraordinary cleaning work done — I am completely satisfied.' },
    { author: 'Melinda Frye',   rating: 5, content: 'They were INCREDIBLE. Came to our house, cleaned the rug beautifully and delivered it back. Such seamless professional service!' },
    { author: 'Susan B Grandone', rating: 5, content: 'I entrusted my 100% silk Persian rug to Azhar\'s for stain removal and restoration. They did a truly beautiful job — highly recommend.' },
    { author: 'Forrest Brandt', rating: 5, content: 'Their prices are competitive, pickup and delivery were professional, and the results are fantastic. Our 30-year-old rugs look brand new!' },
    { author: 'Jorge G. Blodek', rating: 5, content: 'My rug that is over 20 years old was washed at Azhar\'s and came out looking like brand new. I certainly recommend this to everyone.' },
  ]);

  // Admin user
  await User.create({
    name: 'Admin', email: 'admin@azharsrugs.com',
    password: 'admin123456', role: 'admin',
  });

  console.log('✅  Seed data inserted successfully!');
  console.log('👤  Admin: admin@azharsrugs.com / admin123456');
  process.exit(0);
};

seedData().catch((err) => { console.error(err); process.exit(1); });
