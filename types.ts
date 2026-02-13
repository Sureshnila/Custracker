export type Role = 'admin' | 'user';

export type LoanStatus = 'Loan Pending' | 'Progress' | 'Closed';

export type NoteStatus = 'Pending' | 'Approved';

export interface User {
  id: string;
  username: string;
  password?: string; // In a real app, never store plain text on client. This is for demo simulation.
  role: Role;
  name: string;
  contactNumber: string;
  idNumber: string;
}

export interface Customer {
  id: string;
  name: string;
  address: string;
  contactNumber: string;
  idNumber: string;
  loanAmount: number;
  daysDuration: number;
  loanStartDate: string; // ISO Date string
  dueDate: string; // ISO Date string
  status: LoanStatus;
}

export interface Note {
  id: string;
  userId: string;
  userName: string;
  description: string;
  status: NoteStatus;
  createdAt: string;
}

export interface DashboardStats {
  totalCustomers: number;
  totalActiveLoanAmount: number;
  totalLoansCount: number;
}