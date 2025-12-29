'use client';

import { useState, useTransition } from 'react';
import { createEmployee, updateEmployee, deleteEmployee } from '@/app/actions/users';
import { User, Pencil, Trash2, Plus, X } from 'lucide-react';

interface Employee {
  id: number;
  username: string;
  name: string | null;
  role: string;
}

export default function EmployeeManagement({ employees }: { employees: Employee[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      let result;
      if (editingEmployee) {
        formData.append('id', editingEmployee.id.toString());
        result = await updateEmployee(null, formData);
      } else {
        result = await createEmployee(null, formData);
      }

      if (result.error) {
        setError(result.error);
      } else {
        setIsModalOpen(false);
        setEditingEmployee(null);
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      startTransition(async () => {
        const result = await deleteEmployee(id);
        if (result.error) {
          alert(result.error);
        }
      });
    }
  };

  const openAddModal = () => {
    setEditingEmployee(null);
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (employee: Employee) => {
    setEditingEmployee(employee);
    setError(null);
    setIsModalOpen(true);
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Employees</h2>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-lg bg-[#E67E22] px-4 py-2 text-white transition-colors hover:bg-[#d35400]"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="border-b bg-gray-50 text-xs uppercase text-gray-700">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center">No employees found</td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{employee.name}</td>
                  <td className="px-6 py-4">{employee.username}</td>
                  <td className="px-6 py-4 capitalize">{employee.role}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(employee)}
                        className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(employee.id)}
                        className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {editingEmployee ? 'Edit Employee' : 'Add Employee'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500">
                {error}
              </div>
            )}

            <form action={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                <input
                  name="name"
                  type="text"
                  defaultValue={editingEmployee?.name || ''}
                  required
                  className="block w-full rounded-lg border border-gray-200 px-3 py-2 text-black focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
                <input
                  name="username"
                  type="text"
                  defaultValue={editingEmployee?.username || ''}
                  required
                  className="block w-full rounded-lg border border-gray-200 px-3 py-2 text-black focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  {editingEmployee ? 'New Password (leave blank to keep current)' : 'Password'}
                </label>
                <input
                  name="password"
                  type="password"
                  required={!editingEmployee}
                  className="block w-full rounded-lg border border-gray-200 px-3 py-2 text-black focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Role</label>
                <select
                  name="role"
                  defaultValue={editingEmployee?.role || 'employee'}
                  className="block w-full rounded-lg border border-gray-200 px-3 py-2 text-black focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-[#E67E22] px-4 py-2 font-medium text-white hover:bg-[#d35400] disabled:opacity-70"
                >
                  {isPending ? 'Saving...' : 'Save Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
