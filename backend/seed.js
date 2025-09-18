import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  { title: 'iPhone 14', description: 'Latest Apple iPhone', price: 79999, category: 'Electronics', image: '', countInStock: 5 },
  { title: 'Samsung Galaxy S23', description: 'Flagship Android phone', price: 69999, category: 'Electronics', image: '', countInStock: 8 },
  { title: 'Nike Shoes', description: 'Running shoes', price: 4999, category: 'Fashion', image: '', countInStock: 15 },
  { title: 'Wrist Watch', description: 'Analog wrist watch', price: 1999, category: 'Fashion', image: '', countInStock: 20 },
  { title: 'Headphones', description: 'Wireless Bluetooth headphones', price: 2999, category: 'Electronics', image: '', countInStock: 10 }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Database seeded');
    process.exit();
  })
  .catch(err => console.error(err));
