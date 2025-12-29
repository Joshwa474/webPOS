'use client';

import { useState } from 'react';
import { addProduct, deleteProduct, updateProduct } from '@/app/actions/products';

type Product = {
  id: number;
  name: string;
  price: number;
  category: string | null;
  description: string | null;
  available: boolean | null;
};

export function ProductManagement({ products }: { products: Product[] }) {
  const [editingId, setEditingId] = useState<number | null>(null);

  return (
    <div className="space-y-8">
        {/* Add Product Form */}
        <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-medium">Add New Product</h2>
            <form action={addProduct} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5 items-end">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input name="name" type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Price</label>
                    <input name="price" type="number" step="0.01" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <input name="category" type="text" className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm text-black" />
                </div>
                <div className="lg:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <input name="description" type="text" className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm text-black" />
                </div>
                <div className="md:col-span-2 lg:col-span-1">
                    <button type="submit" className="w-full rounded-md bg-[#E67E22] px-4 py-2 text-white hover:bg-[#d35400]">Add Product</button>
                </div>
            </form>
        </div>

        {/* Product List */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                        <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                    {products.map((product) => (
                        <tr key={product.id}>
                            {editingId === product.id ? (
                                <td colSpan={5} className="px-6 py-4">
                                    <form action={async (formData) => {
                                        await updateProduct(formData);
                                        setEditingId(null);
                                    }} className="flex gap-2 items-center flex-wrap">
                                        <input type="hidden" name="id" value={product.id} />
                                        <input name="name" defaultValue={product.name} className="border p-1 rounded w-32 text-black" placeholder="Name" />
                                        <input name="price" defaultValue={product.price} type="number" step="0.01" className="border p-1 rounded w-24 text-black" placeholder="Price" />
                                        <input name="category" defaultValue={product.category || ''} className="border p-1 rounded w-32 text-black" placeholder="Category" />
                                        <label className="flex items-center gap-1">
                                            <input name="available" type="checkbox" defaultChecked={product.available || false} />
                                            <span className="text-sm">Avail</span>
                                        </label>
                                        <button type="submit" className="text-green-600 hover:text-green-900">Save</button>
                                        <button type="button" onClick={() => setEditingId(null)} className="text-gray-600 hover:text-gray-900">Cancel</button>
                                    </form>
                                </td>
                            ) : (
                                <>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {product.available ? 'Available' : 'Unavailable'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => setEditingId(product.id)} className="text-[#E67E22] hover:text-[#d35400] mr-4">Edit</button>
                                        <button onClick={async () => {
                                            if (confirm('Are you sure?')) {
                                                await deleteProduct(product.id);
                                            }
                                        }} className="text-red-600 hover:text-red-900">Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
}
