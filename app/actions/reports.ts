'use server'

import { db } from '@/db';
import { orders, orderItems, products } from '@/db/schema';
import { eq, desc, sql } from 'drizzle-orm';

export async function getAllBills() {
  return await db.select().from(orders).orderBy(desc(orders.createdAt)).all();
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

export async function getSalesReport() {
  // Total Sales
  const totalSalesResult = await db.select({ value: sql<number>`sum(${orders.totalAmount})` }).from(orders).where(eq(orders.status, 'completed')).get();
  const totalSales = totalSalesResult?.value || 0;

  // Total Orders
  const totalOrdersResult = await db.select({ value: sql<number>`count(*)` }).from(orders).where(eq(orders.status, 'completed')).get();
  const totalOrders = totalOrdersResult?.value || 0;

  // Sales by Date (Last 30 days roughly, or just all)
  // SQLite date string format: YYYY-MM-DD HH:MM:SS. Substring(0, 10) gives YYYY-MM-DD.
  const salesByDate = await db.select({
    date: sql<string>`substr(${orders.createdAt}, 1, 10)`,
    amount: sql<number>`sum(${orders.totalAmount})`,
    count: sql<number>`count(*)`
  })
  .from(orders)
  .where(eq(orders.status, 'completed'))
  .groupBy(sql`substr(${orders.createdAt}, 1, 10)`)
  .orderBy(desc(sql`substr(${orders.createdAt}, 1, 10)`))
  .all();

  // Top Selling Products
  const topProducts = await db.select({
    name: products.name,
    quantity: sql<number>`sum(${orderItems.quantity})`,
    revenue: sql<number>`sum(${orderItems.quantity} * ${orderItems.price})`
  })
  .from(orderItems)
  .leftJoin(orders, eq(orderItems.orderId, orders.id))
  .leftJoin(products, eq(orderItems.productId, products.id))
  .where(eq(orders.status, 'completed'))
  .groupBy(products.name)
  .orderBy(desc(sql`sum(${orderItems.quantity})`))
  .limit(10)
  .all();

  return {
    totalSales,
    totalOrders,
    salesByDate,
    topProducts
  };
}
