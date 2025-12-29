'use server'

import { db } from '@/db';
import { products } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const price = parseFloat(formData.get('price') as string);
  const category = formData.get('category') as string;
  const description = formData.get('description') as string;

  await db.insert(products).values({
    name,
    price,
    category,
    description,
  });

  revalidatePath('/admin');
}

export async function deleteProduct(id: number) {
  await db.delete(products).where(eq(products.id, id));
  revalidatePath('/admin');
}

export async function updateProduct(formData: FormData) {
    const id = parseInt(formData.get('id') as string);
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    
    // Checkbox handling: if present, it's 'on', otherwise null/undefined
    const available = formData.get('available') === 'on';

    await db.update(products).set({
        name,
        price,
        category,
        description,
        available
    }).where(eq(products.id, id));
    
    revalidatePath('/admin');
}
