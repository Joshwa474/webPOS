import { db } from '@/db';
import { products } from '@/db/schema';
import { POS } from './POS';

export default async function EmployeePage() {
  const allProducts = await db.select().from(products).all();

  return <POS products={allProducts} />;
}
