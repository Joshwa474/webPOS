import { db } from './index';
import { users, products } from './schema';
import * as bcrypt from 'bcryptjs';

async function seed() {
  console.log('Seeding database...');

  // Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  try {
    await db.insert(users).values({
        username: 'admin',
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin'
    });
    console.log('Admin user created');
  } catch (e) {
      console.log('Admin user might already exist');
  }
  
  // Create Employee User
  const employeePassword = await bcrypt.hash('employee123', 10);
  try {
    await db.insert(users).values({
        username: 'employee',
        password: employeePassword,
        name: 'Employee User',
        role: 'employee'
    });
    console.log('Employee user created');
  } catch (e) {
      console.log('Employee user might already exist');
  }

  // Create some products
  try {
      await db.insert(products).values([
          { name: 'Espresso', price: 3.50, category: 'Coffee', description: 'Strong black coffee' },
          { name: 'Cappuccino', price: 4.50, category: 'Coffee', description: 'Espresso with steamed milk and foam' },
          { name: 'Latte', price: 4.50, category: 'Coffee', description: 'Espresso with steamed milk' },
          { name: 'Croissant', price: 3.00, category: 'Food', description: 'Buttery pastry' },
          { name: 'Muffin', price: 2.50, category: 'Food', description: 'Blueberry muffin' },
      ]);
      console.log('Products seeded');
  } catch (e) {
      console.log('Products might already exist or error seeding products', e);
  }

  console.log('Seeding complete');
}

seed().catch(console.error);
