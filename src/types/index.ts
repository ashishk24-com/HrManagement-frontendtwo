export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'hr' | 'manager' | 'employee';
  avatar?: string;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  joiningDate: string;
  status: 'active' | 'on_leave' | 'terminated';
  salary: number;
  manager?: string;
  avatar?: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'present' | 'absent' | 'late' | 'half_day';
  notes?: string;
}

export interface Leave {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  type: 'annual' | 'sick' | 'maternity' | 'paternity' | 'unpaid' | 'other';
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  period: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  netSalary: number;
  status: 'draft' | 'processed' | 'paid';
  processedAt?: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  status: 'applied' | 'screening' | 'interview' | 'technical' | 'offer' | 'hired' | 'rejected';
  source: string;
  appliedAt: string;
  resume?: string;
}

export interface Performance {
  id: string;
  employeeId: string;
  reviewerId: string;
  period: string;
  ratings: {
    productivity: number;
    quality: number;
    teamwork: number;
    initiative: number;
    communication: number;
  };
  overallRating: number;
  comments: string;
  goals: string[];
  status: 'draft' | 'submitted' | 'acknowledged';
  createdAt: string;
  submittedAt?: string;
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  employeeCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}