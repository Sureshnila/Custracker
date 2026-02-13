import React, { useMemo } from 'react';
import { Users, CreditCard, FileText, Calendar, ArrowRight } from 'lucide-react';
import { Customer } from '../types';

interface DashboardProps {
  customers: Customer[];
  isAdmin: boolean;
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ customers, isAdmin, onNavigate }) => {
  const stats = useMemo(() => {
    const totalCustomers = customers.length;
    const totalLoans = customers.length; // Assuming 1 active loan per customer for this model
    const totalAmount = customers.reduce((sum, c) => sum + (c.status === 'Progress' ? Number(c.loanAmount) : 0), 0);
    
    return { totalCustomers, totalLoans, totalAmount };
  }, [customers]);

  const cards = [
    { 
      label: 'Total Customers', 
      value: stats.totalCustomers, 
      icon: Users, 
      color: 'bg-blue-500', 
      onClick: () => onNavigate('customers') 
    },
    { 
      label: 'Active Loan Volume', 
      value: `$${stats.totalAmount.toLocaleString()}`, 
      icon: CreditCard, 
      color: 'bg-emerald-500',
      onClick: () => onNavigate('customers')
    },
  ];

  const quickLinks = [
    { label: 'Manage Customers', icon: Users, tab: 'customers', desc: 'Add or edit customer details' },
    { label: 'View Calendar', icon: Calendar, tab: 'calendar', desc: 'Check due dates and schedules' },
    { label: 'Daily Notes', icon: FileText, tab: 'notes', desc: 'Track daily progress notes' },
    ...(isAdmin ? [{ label: 'User Management', icon: Users, tab: 'users', desc: 'Manage system access' }] : []),
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Welcome back to Day Tracking Loan.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div 
            key={idx} 
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
            onClick={card.onClick}
          >
            <div>
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{card.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.color} text-white`}>
              <card.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link) => (
            <div 
              key={link.tab}
              onClick={() => onNavigate(link.tab)}
              className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-indigo-300 hover:ring-2 hover:ring-indigo-50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <link.icon size={24} />
                </div>
                <ArrowRight size={20} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h4 className="text-base font-semibold text-gray-900">{link.label}</h4>
              <p className="text-sm text-gray-500 mt-1">{link.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
