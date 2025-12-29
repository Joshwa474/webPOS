'use client';

import { useState } from 'react';
import { Coffee, Users, FileText, BarChart3, LogOut } from 'lucide-react';
import { ProductManagement } from './ProductManagement';
import EmployeeManagement from './EmployeeManagement';
import BillsView from './BillsView';
import SalesReports from './SalesReports';
import { logout } from '@/app/actions/auth';

interface DashboardProps {
  products: any[];
  employees: any[];
  bills: any[];
  salesData: any;
  user: { name: string };
}

export default function Dashboard({ products, employees, bills, salesData, user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('menu');

  const tabs = [
    { id: 'menu', label: 'Menu Management', icon: Coffee },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'bills', label: 'Bills', icon: FileText },
    { id: 'reports', label: 'Sales Reports', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Coffee className="text-[#E67E22]" size={28} />
          <div>
            <h1 className="text-xl font-bold text-gray-800">Josh Café <span className="text-gray-500 font-normal">- Admin Dashboard</span></h1>
            <p className="text-xs text-gray-500">Welcome, {user.name || 'Admin User'}</p>
          </div>
        </div>
        <button
          onClick={() => logout()}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white px-6 border-b border-gray-200">
        <div className="flex gap-6 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center gap-2 border-b-2 px-2 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#E67E22] text-[#E67E22]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={18} className={activeTab === tab.id ? 'text-[#E67E22]' : 'text-gray-400 group-hover:text-gray-600'} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        {activeTab === 'menu' && (
          <div>
             <h2 className="mb-6 text-xl font-semibold text-gray-800">Menu Items</h2>
            <ProductManagement products={products} />
          </div>
        )}
        {activeTab === 'employees' && <EmployeeManagement employees={employees} />}
        {activeTab === 'bills' && <BillsView bills={bills} />}
        {activeTab === 'reports' && <SalesReports data={salesData} />}
      </main>
    </div>
  );
}
