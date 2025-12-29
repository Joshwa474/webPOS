'use server'

import { db } from '@/db';
import { orders, orderItems, products } from '@/db/schema';
import { getSession } from '@/app/lib/auth';
import { eq, desc } from 'drizzle-orm';

export async function createOrder(data: {
    customerName: string,
    items: { productId: number, quantity: number, price: number }[],
    totalAmount: number
}) {
    const session = await getSession();
    const userId = session?.id;

    const result = await db.insert(orders).values({
        customerName: data.customerName,
        totalAmount: data.totalAmount,
        status: 'completed',
        createdBy: userId
    }).returning({ insertedId: orders.id });

    const orderId = result[0].insertedId;

    for (const item of data.items) {
        await db.insert(orderItems).values({
            orderId,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
        });
    }

    return { success: true, orderId };
}

export async function getRecentBills(limit = 10) {
    return await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit).all();
}

export async function getBillDetails(orderId: number) {
  const order = await db.select().from(orders).where(eq(orders.id, orderId)).get();
  
  if (!order) return null;

  const items = await db.select({
    id: orderItems.id,
    quantity: orderItems.quantity,
    price: orderItems.price,
    productName: products.name,
  })
  .from(orderItems)
  .leftJoin(products, eq(orderItems.productId, products.id))
  .where(eq(orderItems.orderId, orderId))
  .all();

  return { ...order, items };
}
