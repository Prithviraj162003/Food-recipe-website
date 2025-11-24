import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Recipe from './models/Recipe.js';
import User from './models/User.js';

dotenv.config();

(async () => {
  try {
    await connectDB();
    console.log('Seeding DB...');

    await Recipe.deleteMany({});
    await User.deleteMany({});

    const demoUser = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'password123'
    });

    const sample = [
      {
        title: 'Paneer Butter Masala',
        imageUrl: 'https://images.unsplash.com/photo-1604908554163-165456d23847?w=900&q=80',
        description: 'Creamy paneer curry',
        isPublished: true,
        createdBy: demoUser._id
      },
      {
        title: 'Hyderabadi Biryani',
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&q=80',
        description: 'Fragrant biryani',
        isPublished: true,
        createdBy: demoUser._id
      },
      {
        title: 'Margherita Pizza',
        imageUrl: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=900&q=80',
        description: 'Classic pizza',
        isPublished: false,
        createdBy: demoUser._id
      },
      {
        title: 'Sushi Platter',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-eacef0df6022?w=900&q=80',
        description: 'Assorted sushi',
        isPublished: false,
        createdBy: demoUser._id
      },
      {
        title: 'Chicken Tikka Masala',
        imageUrl: 'https://images.unsplash.com/photo-1603899122723-a39d3c7ab4cc?w=900&q=80',
        description: 'Grilled chicken in spicy sauce',
        isPublished: true,
        createdBy: demoUser._id
      },
      {
        title: 'Masala Dosa',
        imageUrl: 'https://images.unsplash.com/photo-1630851840636-7a3d51a3aaee?w=900&q=80',
        description: 'Crispy dosa with potato filling',
        isPublished: true,
        createdBy: demoUser._id
      },
      {
        title: 'Gulab Jamun',
        imageUrl: 'https://images.unsplash.com/photo-1635321613540-2872e12e0c43?w=900&q=80',
        description: 'Milk-based sweet dessert',
        isPublished: true,
        createdBy: demoUser._id
      }
    ];

    await Recipe.insertMany(sample);
    console.log('Seeded recipes and demo user.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
