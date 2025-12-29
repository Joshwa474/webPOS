'use client';

import { useState } from 'react';
import { createOrder, getRecentBills, getBillDetails } from '@/app/actions/orders';
import { QRCodeSVG } from 'qrcode.react';
import { Trash2, History, FileText, X, Printer, Eye } from 'lucide-react';

type Product = {
  id: number;
  name: string;
  price: number;
  category: string | null;
  available: boolean | null;
};

type CartItem = Product & { quantity: number };

export function POS({ products }: { products: Product[] }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<number | null>(null);
  const [showRecentBills, setShowRecentBills] = useState(false);
  const [recentBills, setRecentBills] = useState<any[]>([]);
  const [viewingBill, setViewingBill] = useState<any>(null);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id === productId) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    if (confirm('Are you sure you want to clear the cart?')) {
        setCart([]);
        setCustomerName('');
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!customerName) {
        alert('Please enter customer name');
        return;
    }
    setShowPayment(true);
  };

  const confirmPayment = async () => {
      const result = await createOrder({
          customerName,
          items: cart.map(item => ({ productId: item.id, quantity: item.quantity, price: item.price })),
          totalAmount: total
      });

      if (result.success) {
          setLastOrderId(result.orderId);
          setShowPayment(false);
      }
  };

  const reset = () => {
      setCart([]);
      setCustomerName('');
      setLastOrderId(null);
      setShowPayment(false);
  }

  const fetchRecentBills = async () => {
      const bills = await getRecentBills();
      setRecentBills(bills);
      setShowRecentBills(true);
  };

  const handleViewBill = async (orderId: number) => {
      const details = await getBillDetails(orderId);
      setViewingBill(details);
  };

  if (lastOrderId) {
      return (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="bg-white p-8 rounded shadow text-center w-full max-w-md">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900">Order #{lastOrderId} Completed!</h2>
                  <p className="text-gray-900">Customer: {customerName}</p>
                  <p className="text-xl font-bold mt-2 text-gray-900">Total: ₹{total.toFixed(2)}</p>
                  
                  {/* Bill Generator View (Simple) */}
                  <div className="mt-8 border-t pt-4 text-left">
                      <h3 className="font-bold mb-2 text-gray-900">Receipt</h3>
                      {cart.map(item => (
                          <div key={item.id} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
                              <span className="text-gray-900">{item.name} x{item.quantity}</span>
                              <span className="text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                      ))}
                      <div className="flex justify-between font-bold mt-2 pt-2 border-t text-gray-900">
                          <span>Total</span>
                          <span>₹{total.toFixed(2)}</span>
                      </div>
                  </div>

                  <div className="print:hidden">
                    <button onClick={() => window.print()} className="mt-6 bg-gray-800 text-white px-4 py-2 rounded mr-2 hover:bg-gray-700">Print Bill</button>
                    <button onClick={reset} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">New Order</button>
                  </div>
              </div>
          </div>
      )
  }

  return (
    <div className="flex h-full">
      {/* Products Grid */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
            <button onClick={fetchRecentBills} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
                <History size={20} />
                Recent Bills
            </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.filter(p => p.available).map((product) => (
            <div
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-white p-4 rounded-lg shadow cursor-pointer hover:shadow-md transition-shadow border border-gray-100 select-none active:scale-95 transition-transform"
            >
              <h3 className="font-medium text-lg text-gray-900">{product.name}</h3>
              <p className="text-gray-500 text-sm">{product.category}</p>
              <p className="text-blue-600 font-bold mt-2">₹{product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col h-full shadow-xl">
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold text-gray-900">Current Order</h2>
            {cart.length > 0 && (
                <button onClick={clearCart} className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1">
                    <Trash2 size={16} /> Clear
                </button>
            )}
          </div>
          <input 
            type="text" 
            placeholder="Customer Name" 
            className="w-full mt-2 p-2 border rounded text-black placeholder-gray-500"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <p className="text-gray-400 text-center mt-10">Cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-600">₹{item.price.toFixed(2)} x {item.quantity}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 text-black">-</button>
                  <span className="w-4 text-center text-black">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 text-black">+</button>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 ml-2 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-gray-200 bg-orange-50">
          <div className="flex justify-between text-xl font-bold mb-4">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">₹{total.toFixed(2)}</span>
          </div>
          <button 
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Payment</h2>
            <div className="flex justify-center mb-6 bg-white p-4 rounded">
                <QRCodeSVG value={`https://payment-link.com?amount=${total}&customer=${encodeURIComponent(customerName)}`} size={200} />
            </div>
            <p className="mb-6 text-gray-600">Scan QR to pay ₹{total.toFixed(2)}</p>
            
            <div className="flex gap-4">
                <button 
                    onClick={() => setShowPayment(false)}
                    className="flex-1 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-700"
                >
                    Cancel
                </button>
                <button 
                    onClick={confirmPayment}
                    className="flex-1 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Confirm Payment
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Bills Modal */}
      {showRecentBills && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div className="p-6 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Recent Bills</h2>
                <button onClick={() => setShowRecentBills(false)} className="text-gray-500 hover:text-gray-700">
                    <X size={24} />
                </button>
            </div>
            <div className="overflow-y-auto p-6">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                        <tr>
                            <th className="px-4 py-2">ID</th>
                            <th className="px-4 py-2">Customer</th>
                            <th className="px-4 py-2">Date</th>
                            <th className="px-4 py-2">Amount</th>
                            <th className="px-4 py-2 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {recentBills.map(bill => (
                            <tr key={bill.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3 text-gray-900">#{bill.id}</td>
                                <td className="px-4 py-3 text-gray-900">{bill.customerName || 'Walk-in'}</td>
                                <td className="px-4 py-3 text-gray-600">{new Date(bill.createdAt).toLocaleDateString()}</td>
                                <td className="px-4 py-3 font-medium text-gray-900">${bill.totalAmount.toFixed(2)}</td>
                                <td className="px-4 py-3 text-right">
                                    <button 
                                        onClick={() => handleViewBill(bill.id)}
                                        className="text-blue-600 hover:bg-blue-50 p-2 rounded"
                                    >
                                        <Eye size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      )}

      {/* Bill Details Modal (for Viewing/Printing) */}
      {viewingBill && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
             <div className="bg-white p-8 rounded shadow text-center w-full max-w-md max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-4 print:hidden">
                    <h2 className="text-2xl font-bold text-gray-900">Order #{viewingBill.id}</h2>
                    <button onClick={() => setViewingBill(null)} className="text-gray-500 hover:text-gray-700">
                        <X size={24} />
                    </button>
                  </div>
                  
                  <div className="text-left space-y-2 mb-6">
                    <p className="text-gray-900"><span className="font-semibold">Customer:</span> {viewingBill.customerName || 'Walk-in'}</p>
                    <p className="text-gray-900"><span className="font-semibold">Date:</span> {new Date(viewingBill.createdAt).toLocaleString()}</p>
                    <p className="text-gray-900"><span className="font-semibold">Status:</span> {viewingBill.status}</p>
                  </div>

                  <div className="border-t border-b py-4 mb-4 text-left">
                      <h3 className="font-bold mb-2 text-gray-900">Items</h3>
                      <div className="space-y-2">
                        {viewingBill.items.map((item: any) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-gray-900">{item.productName} x{item.quantity}</span>
                                <span className="text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                      </div>
                  </div>

                  <div className="flex justify-between font-bold text-xl text-gray-900 mb-8">
                      <span>Total</span>
                      <span>₹{viewingBill.totalAmount.toFixed(2)}</span>
                  </div>

                  <div className="print:hidden flex gap-3">
                    <button onClick={() => window.print()} className="flex-1 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 flex items-center justify-center gap-2">
                        <Printer size={18} /> Print
                    </button>
                    <button onClick={() => setViewingBill(null)} className="flex-1 border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 text-gray-700">
                        Close
                    </button>
                  </div>
              </div>
        </div>
      )}
    </div>
  );
}
