import { db } from '@/db';
import { products, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getEmployees } from '@/app/actions/users';
import { getAllBills, getSalesReport } from '@/app/actions/reports';
import { getSession } from '@/app/lib/auth';
import { redirect } from 'next/navigation';
import Dashboard from './Dashboard';

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== 'admin') {
    redirect('/login');
  }

  // Fetch all necessary data
  const [
    allProducts,
    allEmployees,
    allBills,
    salesReportData,
    currentUser
  ] = await Promise.all([
    db.select().from(products).all(),
    getEmployees(),
    getAllBills(),
    getSalesReport(),
    db.select().from(users).where(eq(users.id, session.id)).get()
  ]);

  return (
    <Dashboard
      products={allProducts}
      employees={allEmployees}
      bills={allBills}
      salesData={salesReportData}
      user={{ name: currentUser?.name || session.username }}
    />
  );
}
