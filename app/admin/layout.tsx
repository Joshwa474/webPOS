import { getSession } from '@/app/lib/auth';
import { redirect } from 'next/navigation';
import { logout } from '@/app/actions/auth';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session || session.role !== 'admin') {
    redirect('/login');
  }

  return (
    <div className="min-h-screen">
      <main>
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
            {children}
        </div>
      </main>
    </div>
  );
}
