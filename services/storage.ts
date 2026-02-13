import { User, Customer, Note, Role, LoanStatus, NoteStatus } from '../types';

const USERS_KEY = 'dtl_users';
const CUSTOMERS_KEY = 'dtl_customers';
const NOTES_KEY = 'dtl_notes';
const CURRENT_USER_KEY = 'dtl_current_user';

// Initial Seed Data
const seedData = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const initialUsers: User[] = [
      {
        id: '1',
        username: 'admin',
        password: 'admin123', // Demo purposes only
        role: 'admin',
        name: 'Administrator',
        contactNumber: '000-000-0000',
        idNumber: 'ADMIN001'
      },
      {
        id: '2',
        username: 'user',
        password: 'user123',
        role: 'user',
        name: 'John Doe',
        contactNumber: '555-555-5555',
        idNumber: 'USER001'
      }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
  }

  if (!localStorage.getItem(CUSTOMERS_KEY)) {
    const initialCustomers: Customer[] = [
      {
        id: '101',
        name: 'Alice Johnson',
        address: '123 Maple St',
        contactNumber: '555-0101',
        idNumber: 'CUST-001',
        loanAmount: 5000,
        daysDuration: 30,
        loanStartDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'Progress'
      },
      {
        id: '102',
        name: 'Bob Smith',
        address: '456 Oak Ave',
        contactNumber: '555-0102',
        idNumber: 'CUST-002',
        loanAmount: 2500,
        daysDuration: 15,
        loanStartDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'Loan Pending'
      }
    ];
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(initialCustomers));
  }

  if (!localStorage.getItem(NOTES_KEY)) {
    localStorage.setItem(NOTES_KEY, JSON.stringify([]));
  }
};

// Initialize on load
seedData();

// --- Auth Services ---

export const login = (username: string, password: string): User | null => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    const { password: _, ...userWithoutPass } = user;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
    return userWithoutPass;
  }
  return null;
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  return stored ? JSON.parse(stored) : null;
};

// --- User Services (Admin) ---

export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
};

export const saveUser = (userData: User): void => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === userData.id);
  
  if (existingIndex >= 0) {
    // Keep password if not provided (mock update logic)
    const existing = users[existingIndex];
    users[existingIndex] = { ...existing, ...userData, password: userData.password || existing.password };
  } else {
    users.push(userData);
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const deleteUser = (id: string): void => {
  const users = getUsers().filter(u => u.id !== id);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// --- Customer Services ---

export const getCustomers = (): Customer[] => {
  return JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || '[]') as Customer[];
};

export const saveCustomer = (customerData: Customer): void => {
  const customers = getCustomers();
  const existingIndex = customers.findIndex(c => c.id === customerData.id);

  if (existingIndex >= 0) {
    customers[existingIndex] = customerData;
  } else {
    customers.push(customerData);
  }
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
};

export const deleteCustomer = (id: string): void => {
  const customers = getCustomers().filter(c => c.id !== id);
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
};

// --- Note Services ---

export const getNotes = (): Note[] => {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]') as Note[];
};

export const saveNote = (noteData: Note): void => {
  const notes = getNotes();
  const existingIndex = notes.findIndex(n => n.id === noteData.id);

  if (existingIndex >= 0) {
    notes[existingIndex] = noteData;
  } else {
    notes.push(noteData);
  }
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const approveNote = (id: string): void => {
  const notes = getNotes();
  const note = notes.find(n => n.id === id);
  if (note) {
    note.status = 'Approved';
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }
};