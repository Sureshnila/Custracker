import React, { useState } from 'react';
import { Customer, User, LoanStatus } from '../types';
import { Plus, Edit2, Search } from 'lucide-react';
import Modal from '../components/Modal';
import * as storage from '../services/storage';

interface CustomersProps {
  customers: Customer[];
  user: User;
  refreshData: () => void;
}

const Customers: React.FC<CustomersProps> = ({ customers, user, refreshData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Partial<Customer>>({});

  const isAdmin = user.role === 'admin';

  const handleOpenModal = (customer?: Customer) => {
    if (customer) {
      setEditingCustomer(customer);
      setFormData(customer);
    } else {
      setEditingCustomer(null);
      setFormData({
        status: 'Loan Pending',
        daysDuration: 30,
        loanStartDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCustomer: Customer = {
      id: editingCustomer?.id || Date.now().toString(),
      name: formData.name || '',
      address: formData.address || '',
      contactNumber: formData.contactNumber || '',
      idNumber: formData.idNumber || '',
      loanAmount: Number(formData.loanAmount) || 0,
      daysDuration: Number(formData.daysDuration) || 0,
      loanStartDate: formData.loanStartDate || new Date().toISOString(),
      dueDate: formData.dueDate || new Date().toISOString(),
      status: (formData.status as LoanStatus) || 'Loan Pending',
    };

    storage.saveCustomer(newCustomer);
    refreshData();
    setIsModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Progress': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      case 'Loan Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.idNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalLoanAmount = filteredCustomers.reduce((sum, c) => sum + (c.status === 'Progress' ? Number(c.loanAmount) : 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
           <p className="text-gray-500 text-sm">Manage loan applications and customer details.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={18} className="mr-2" />
          New Customer
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
           <div className="relative w-full max-w-md">
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
             <input 
               type="text" 
               placeholder="Search by name or ID..."
               className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="hidden sm:block text-right">
              <span className="text-xs text-gray-500 uppercase font-semibold">Total Active Loans</span>
              <p className="text-lg font-bold text-emerald-600">${totalLoanAmount.toLocaleString()}</p>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">ID Number</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Loan Amount</th>
                <th className="px-6 py-3">Start Date</th>
                <th className="px-6 py-3">Due Date</th>
                <th className="px-6 py-3">Duration</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCustomers.length > 0 ? filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{customer.name}</td>
                  <td className="px-6 py-4">{customer.idNumber}</td>
                  <td className="px-6 py-4">{customer.contactNumber}</td>
                  <td className="px-6 py-4 font-medium text-emerald-600">${customer.loanAmount.toLocaleString()}</td>
                  <td className="px-6 py-4">{customer.loanStartDate ? new Date(customer.loanStartDate).toLocaleDateString() : '-'}</td>
                  <td className="px-6 py-4">{new Date(customer.dueDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{customer.daysDuration} Days</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleOpenModal(customer)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      <Edit2 size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-gray-400">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-200 sm:hidden">
             <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Total Loan Amount</span>
                <span className="text-lg font-bold text-emerald-600">${totalLoanAmount.toLocaleString()}</span>
             </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? "Edit Customer" : "Add New Customer"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              required
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={formData.name || ''}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              required
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={formData.address || ''}
              onChange={e => setFormData({...formData, address: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                <input
                required
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.contactNumber || ''}
                onChange={e => setFormData({...formData, contactNumber: e.target.value})}
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ID Number</label>
                <input
                required
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.idNumber || ''}
                onChange={e => setFormData({...formData, idNumber: e.target.value})}
                />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount ($)</label>
                <input
                required
                type="number"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.loanAmount || ''}
                onChange={e => setFormData({...formData, loanAmount: Number(e.target.value)})}
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days)</label>
                <input
                required
                type="number"
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.daysDuration || ''}
                onChange={e => setFormData({...formData, daysDuration: Number(e.target.value)})}
                />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                 <input
                  required
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={formData.loanStartDate ? new Date(formData.loanStartDate).toISOString().split('T')[0] : ''}
                  onChange={e => setFormData({...formData, loanStartDate: e.target.value})}
                />
             </div>
             <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                 <input
                  required
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''}
                  onChange={e => setFormData({...formData, dueDate: e.target.value})}
                />
             </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              disabled={!isAdmin}
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value as LoanStatus})}
            >
                <option value="Loan Pending">Loan Pending</option>
                <option value="Progress">Progress</option>
                <option value="Closed">Closed</option>
            </select>
            {!isAdmin && <p className="text-xs text-gray-400 mt-1">Only Administrators can change status.</p>}
          </div>

          <div className="flex justify-end pt-4">
             <button
               type="button"
               onClick={() => setIsModalOpen(false)}
               className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg mr-2 transition-colors"
             >
               Cancel
             </button>
             <button
               type="submit"
               className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-colors"
             >
               {editingCustomer ? 'Update Customer' : 'Add Customer'}
             </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Customers;