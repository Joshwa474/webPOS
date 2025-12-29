import { getSession } from '@/app/lib/auth';
import { redirect } from 'next/navigation';
import { logout } from '@/app/actions/auth';

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }
  
  // Allow admin to access employee view as well? Usually yes.
  // But strict requirement might say employee only. 
  // Let's allow both for testing, or restrict if role is not employee and not admin.
  if (session.role !== 'employee' && session.role !== 'admin') {
      redirect('/login');
  }

  return (
    <div className="min-h-screen">
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-orange-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex">
              <div className="flex flex-shrink-0 items-center">
                <span className="text-xl font-bold text-gray-800">Cafe POS</span>
              </div>
            </div>
            <div className="flex items-center">
              <span className="mr-4 text-gray-700">Staff: {session.username}</span>
              <form action={logout}>
                <button type="submit" className="text-sm text-red-600 hover:text-red-800">
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main className="h-[calc(100vh-4rem)]">
            {children}
      </main>
    </div>
  );
}
