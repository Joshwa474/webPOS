'use client';

import Image from 'next/image';
import { useActionState } from 'react';
import { login } from '@/app/actions/auth';
import { User, Lock, Coffee } from 'lucide-react';

export default function LoginPage() {
  const [state, action, isPending] = useActionState(login, undefined);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      {/* Header Section */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#E67E22] shadow-md">
             <Coffee size={48} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 font-serif tracking-tight">Josh Café</h1>
        <p className="mt-2 text-sm text-gray-500 font-medium uppercase tracking-wider">Point of Sale System</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">Login</h2>
        
        <form action={action} className="space-y-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={18} />
              </div>
              <input
                name="username"
                type="text"
                placeholder="Enter your username"
                required
                className="block w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 text-gray-700 placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock size={18} />
              </div>
              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                className="block w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 text-gray-700 placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            </div>
          </div>

          {state?.error && (
            <div className="rounded-md bg-red-50 p-3 text-sm text-red-500">
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-[#E67E22] py-3 font-semibold text-white transition-colors hover:bg-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-70"
          >
            {isPending ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
