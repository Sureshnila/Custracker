import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import Customers from './pages/Customers';
import Notes from './pages/Notes';
import UsersPage from './pages/Users';
import CalendarPage from './pages/Calendar';
import * as storage from './services/storage';
import { User, Customer, Note } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  // Check for existing session
  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      loadData();
    }
  }, []);

  const loadData = () => {
    setCustomers(storage.getCustomers());
    setNotes(storage.getNotes());
  };

  const handleLogin = (u: User) => {
    setUser(u);
    loadData();
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    storage.logout();
    setUser(null);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    loadData(); // refresh data on nav
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      onTabChange={handleTabChange}
    >
      {activeTab === 'dashboard' && (
        <Dashboard 
          customers={customers} 
          isAdmin={user.role === 'admin'} 
          onNavigate={handleTabChange} 
        />
      )}
      {activeTab === 'customers' && (
        <Customers 
          customers={customers} 
          user={user} 
          refreshData={loadData} 
        />
      )}
      {activeTab === 'notes' && (
        <Notes 
          notes={notes} 
          user={user} 
          refreshData={loadData} 
        />
      )}
      {activeTab === 'users' && (
        <UsersPage currentUser={user} />
      )}
      {activeTab === 'calendar' && (
        <CalendarPage customers={customers} />
      )}
    </Layout>
  );
}

export default App;
