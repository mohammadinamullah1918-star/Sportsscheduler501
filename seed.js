require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Sport = require('./models/Sport');

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true 
    });
    console.log('MongoDB connected');

    // 1️⃣ Create Admin user
     dmin = new User({
        name: 'Admin',
        email: adminEmail,
        password: hashed,
        role: 'admin'
      });
      await admin.save();
      console.log('Admin user created: admin@sports.com / admin123');
    } else {
      console.log('Admin user already exists');
    }

    // 2️⃣ Create default sports
    const sportsList = ['Football', 'Basketball', 'Cricket', 'Tennis', 'Volleyball'];
    for (let name of sportsList) {
      const exist = await Sport.findOne({ name });
      if (!exist) {
        const sport = new Sport({
          name,
          description: `${name} description`,
          createdBy: existingAdmin ? existingAdmin._id : undefined
        });
        await sport.save();
        console.log(`Sport created: ${name}`);
      } else {
        console.log(`Sport already exists: ${name}`);
      }
    }

    console.log('Seeding completed!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
