'use client';

import { useState } from 'react';
import { getBillDetails } from '@/app/actions/reports';
import { FileText, Eye, X } from 'lucide-react';

interface Order {
  id: number;
  customerName: string | null;
  totalAmount: number;
  status: string | null;
  createdAt: string | null;
}

export default function BillsView({ bills }: { bills: Order[] }) {
  const [selectedBill, setSelectedBill] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleViewDetails = async (id: number) => {
    setIsLoading(true);
    try {
      const details = await getBillDetails(id);
      setSelectedBill(details);
    } catch (error) {
      console.error('Failed to fetch bill details', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Bills History</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="border-b bg-gray-50 text-xs uppercase text-gray-700">
            <tr>
              <th className="px-6 py-3">Bill ID</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bills.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center">No bills found</td>
              </tr>
            ) : (
              bills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">#{bill.id}</td>
                  <td className="px-6 py-4">{new Date(bill.createdAt || '').toLocaleString()}</td>
                  <td className="px-6 py-4">{bill.customerName || 'Walk-in'}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">₹{bill.totalAmount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold leading-5 ${
                      bill.status === 'completed' ? 'bg-green-100 text-green-800' :
                      bill.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {bill.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleViewDetails(bill.id)}
                      className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Bill Details #{selectedBill.id}</h3>
              <button
                onClick={() => setSelectedBill(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="mb-6 space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-medium text-gray-900">{new Date(selectedBill.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <span className="font-medium text-gray-900">{selectedBill.customerName || 'Walk-in'}</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="capitalize text-gray-900">{selectedBill.status}</span>
              </div>
            </div>

            <div className="mb-6 max-h-60 overflow-y-auto rounded-lg border border-gray-100">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Item</th>
                    <th className="px-4 py-2 text-center">Qty</th>
                    <th className="px-4 py-2 text-right">Price</th>
                    <th className="px-4 py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {selectedBill.items.map((item: any) => (
                    <tr key={item.id}>
                      <td className="px-4 py-2 text-gray-900">{item.productName}</td>
                      <td className="px-4 py-2 text-center text-gray-600">{item.quantity}</td>
                      <td className="px-4 py-2 text-right text-gray-600">₹{item.price}</td>
                      <td className="px-4 py-2 text-right font-medium text-gray-900">₹{(item.quantity * item.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-base font-semibold text-gray-900">Total Amount</span>
              <span className="text-xl font-bold text-[#E67E22]">₹{selectedBill.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
