'use server'

import { db } from '@/db';
import { users } from '@/db/schema';
import { eq, ne, and } from 'drizzle-orm';
import * as bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function getEmployees() {
  return await db.select().from(users).where(eq(users.role, 'employee')).all();
}

export async function createEmployee(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!name || !username || !password) {
    return { error: 'Missing fields' };
  }

  try {
    const existingUser = await db.select().from(users).where(eq(users.username, username)).get();
    if (existingUser) {
      return { error: 'Username already exists' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      name,
      username,
      password: hashedPassword,
      role: 'employee',
    });

    revalidatePath('/admin');
    return { success: 'Employee created successfully' };
  } catch (error) {
    console.error('Create employee error:', error);
    return { error: 'Failed to create employee' };
  }
}

export async function updateEmployee(prevState: any, formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const name = formData.get('name') as string;
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!id || !name || !username) {
    return { error: 'Missing fields' };
  }

  try {
    const existingUser = await db.select().from(users).where(and(ne(users.id, id), eq(users.username, username))).get();
    if (existingUser) {
      return { error: 'Username already exists' };
    }

    const updateData: any = { name, username };
    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    await db.update(users).set(updateData).where(eq(users.id, id));

    revalidatePath('/admin');
    return { success: 'Employee updated successfully' };
  } catch (error) {
    console.error('Update employee error:', error);
    return { error: 'Failed to update employee' };
  }
}

export async function deleteEmployee(id: number) {
  try {
    await db.delete(users).where(eq(users.id, id));
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Delete employee error:', error);
    return { error: 'Failed to delete employee' };
  }
}
