const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Admin user created: admin@example.com / admin123');

    // Create regular user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
      role: 'user'
    });
    console.log('Regular user created: user@example.com / user123');

    // Create sample products
    const products = [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        sku: 'ELEC-001',
        category: 'Electronics',
        price: 79.99,
        costPrice: 45.00,
        quantity: 50,
        lowStockThreshold: 10,
        supplier: 'TechSupply Inc.',
        createdBy: admin._id
      },
      {
        name: 'USB-C Charging Cable',
        description: 'Fast charging USB-C cable, 6ft length',
        sku: 'ELEC-002',
        category: 'Electronics',
        price: 14.99,
        costPrice: 5.00,
        quantity: 200,
        lowStockThreshold: 50,
        supplier: 'TechSupply Inc.',
        createdBy: admin._id
      },
      {
        name: 'Cotton T-Shirt',
        description: '100% cotton comfortable t-shirt, available in multiple sizes',
        sku: 'CLTH-001',
        category: 'Clothing',
        price: 24.99,
        costPrice: 10.00,
        quantity: 8,
        lowStockThreshold: 15,
        supplier: 'FashionWholesale',
        createdBy: admin._id
      },
      {
        name: 'Denim Jeans',
        description: 'Classic fit denim jeans',
        sku: 'CLTH-002',
        category: 'Clothing',
        price: 49.99,
        costPrice: 22.00,
        quantity: 30,
        lowStockThreshold: 10,
        supplier: 'FashionWholesale',
        createdBy: admin._id
      },
      {
        name: 'Organic Coffee Beans',
        description: '1lb bag of premium organic coffee beans',
        sku: 'FOOD-001',
        category: 'Food',
        price: 18.99,
        costPrice: 9.00,
        quantity: 5,
        lowStockThreshold: 20,
        supplier: 'Organic Foods Co.',
        createdBy: admin._id
      },
      {
        name: 'Office Desk Chair',
        description: 'Ergonomic office chair with lumbar support',
        sku: 'FURN-001',
        category: 'Furniture',
        price: 199.99,
        costPrice: 85.00,
        quantity: 15,
        lowStockThreshold: 5,
        supplier: 'OfficePlus',
        createdBy: admin._id
      },
      {
        name: 'Power Drill Set',
        description: 'Cordless power drill with 20 piece bit set',
        sku: 'TOOL-001',
        category: 'Tools',
        price: 89.99,
        costPrice: 45.00,
        quantity: 25,
        lowStockThreshold: 8,
        supplier: 'ToolMaster',
        createdBy: admin._id
      },
      {
        name: 'LED Desk Lamp',
        description: 'Adjustable LED desk lamp with USB charging port',
        sku: 'ELEC-003',
        category: 'Electronics',
        price: 34.99,
        costPrice: 15.00,
        quantity: 3,
        lowStockThreshold: 10,
        supplier: 'TechSupply Inc.',
        createdBy: admin._id
      }
    ];

    await Product.insertMany(products);
    console.log(`${products.length} sample products created`);

    console.log('\nSeed completed successfully!');
    console.log('\nYou can now login with:');
    console.log('Admin: admin@example.com / admin123');
    console.log('User: user@example.com / user123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
