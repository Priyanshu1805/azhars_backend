require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const { Collection, User } = require('../models/index');
const Rug = require('../models/Rug');

const collections = [
  { name: 'Silk Master Collection',        slug: 'silk-master',     description: 'Qum & Hereke masterpieces', sortOrder: 1, featured: true },
  { name: 'Jewels of Persia',              slug: 'jewels-of-persia',description: 'Floral Persian classics', sortOrder: 2, featured: true },
  { name: 'Bokhara Rugs',                  slug: 'bokhara',         description: 'Geometric Silk Road patterns', sortOrder: 3 },
  { name: 'Kazak / Khyber / Gabeh',        slug: 'kazak-khyber',    description: 'Bold Caucasus tribal weavings', sortOrder: 4, featured: true },
  { name: 'Antique Tribal Rugs',           slug: 'antique-tribal',  description: 'Vanishing nomadic masterworks', sortOrder: 5 },
  { name: 'Museum Persian Rugs',           slug: 'museum-persian',  description: 'Antique museum-quality Persian', sortOrder: 6 },
  { name: 'Palace Rugs',                   slug: 'palace-rugs',     description: 'Oversize palatial weavings', sortOrder: 7 },
  { name: 'Tapestry Collection',           slug: 'tapestry',        description: 'Pictorial tapestries', sortOrder: 8 },
  { name: 'Kilim Collection',              slug: 'kilim',           description: 'Flat-woven Dhurries and Kilims', sortOrder: 9 },
  { name: 'Vintage Overdye Rugs',          slug: 'vintage-overdye', description: 'Antique rugs reborn with vibrant dyes', sortOrder: 10 },
  { name: 'Oceanic Rugs',                  slug: 'oceanic',         description: 'Solid-color luxury contemporary', sortOrder: 11 },
  { name: 'Contemporary / Modern Rugs',    slug: 'contemporary',    description: 'Modern meets hand-knotted tradition', sortOrder: 12, featured: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/azhars_rugs');
  console.log('✅  MongoDB connected for seeding');

  // Clear
  await Collection.deleteMany({});
  await Rug.deleteMany({});
  await User.deleteMany({ role: 'admin' });
  console.log('🗑️   Cleared old data');

  // Seed collections
  const savedCollections = await Collection.insertMany(collections);
  console.log(`📦  ${savedCollections.length} collections seeded`);

  // Seed admin user
  await User.create({
    name:     'Azhar Admin',
    email:    process.env.ADMIN_EMAIL    || 'admin@azharsrugs.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123456',
    role:     'admin',
  });
  console.log('👤  Admin user created');

  // Seed sample rugs
  const collMap = Object.fromEntries(savedCollections.map(c => [c.slug, c._id]));
  const sampleRugs = [
    { name: '10x13 Kazak Wool Rug 539786',          sku: '539786', collection: collMap['kazak-khyber'],   origin: 'Afghanistan', material: 'Wool',       size: { width: 10, height: 13 }, colors: ['Red','Multi'], price: 80475, salePrice: 40237, onSale: true,  featured: true,  badges: ['Hand Knotted'] },
    { name: "8'x11' Nain Persian Rug 538171",        sku: '538171', collection: collMap['jewels-of-persia'],origin: 'Persia',      material: 'Wool & Silk', size: { width: 8,  height: 11 }, colors: ['Beige','Blue'], price: 17500, salePrice: 8750, onSale: true, featured: true, badges: ['Hand Knotted','Museum Quality'] },
    { name: "4'x5' Isphahan Rug 538236",             sku: '538236', collection: collMap['museum-persian'], origin: 'Persia',      material: 'Silk',       size: { width: 4,  height: 5  }, colors: ['Red','Ivory'], price: 17960, salePrice: 8980, onSale: true, featured: true, badges: ['100% Silk','Museum Quality','Antique'] },
    { name: "12'x15' Sky Blue Oceanic Rug 539241",   sku: '539241', collection: collMap['oceanic'],        origin: 'India',       material: 'Wool',       size: { width: 12, height: 15 }, colors: ['Blue'], price: 16969, salePrice: 8484, onSale: true, featured: true, badges: ['Hand Knotted'] },
    { name: "9'x12' Beige/Multi Nature Rug 538843",  sku: '538843', collection: collMap['contemporary'],   origin: 'India',       material: 'Wool',       size: { width: 9,  height: 12 }, colors: ['Beige','Multi'], price: 11606, salePrice: 5803, onSale: true, newArrival: true, badges: ['Hand Knotted'] },
    { name: "9'x12' Silver/Multi Nature Rug 539250", sku: '539250', collection: collMap['contemporary'],   origin: 'India',       material: 'Wool',       size: { width: 9,  height: 12 }, colors: ['Grey','Multi'], price: 11880, salePrice: 5940, onSale: true, newArrival: true, badges: ['Hand Knotted'] },
    { name: "5'x8' Nain Red/Ivory 539570",           sku: '539570', collection: collMap['museum-persian'], origin: 'Persia',      material: 'Wool & Silk', size: { width: 5, height: 8  }, colors: ['Red','Ivory'], price: 3537, salePrice: 1768, onSale: true, newArrival: true, badges: ['Hand Knotted','Antique'] },
    { name: "8'x11' Kazak 539326",                   sku: '539326', collection: collMap['kazak-khyber'],   origin: 'Afghanistan', material: 'Wool',       size: { width: 8,  height: 11 }, colors: ['Red','Multi'], price: 7428, salePrice: 3714, onSale: true, newArrival: true, badges: ['Hand Knotted'] },
  ];

  const savedRugs = await Rug.insertMany(sampleRugs);
  console.log(`🏺   ${savedRugs.length} rugs seeded`);
  console.log('\n✨  Seeding complete! Run: npm run dev');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
