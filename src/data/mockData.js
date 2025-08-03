import { format, subDays } from 'date-fns';

// Generate dates
const today = new Date();
const formatDate = (date) => format(date, 'yyyy-MM-dd');
const formatDateTime = (date) => format(date, 'yyyy-MM-dd HH:mm:ss');

// Mock Employees
export const employees = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '(555) 123-4567',
    position: 'Senior Developer',
    department: 'Engineering',
    joiningDate: '2021-03-15',
    status: 'active',
    salary: 95000,
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@company.com',
    phone: '(555) 987-6543',
    position: 'HR Manager',
    department: 'Human Resources',
    joiningDate: '2020-06-01',
    status: 'active',
    salary: 85000,
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.johnson@company.com',
    phone: '(555) 765-4321',
    position: 'Project Manager',
    department: 'Product',
    joiningDate: '2022-01-10',
    status: 'active',
    salary: 90000,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '4',
    firstName: 'Emily',
    lastName: 'Williams',
    email: 'emily.williams@company.com',
    phone: '(555) 234-5678',
    position: 'UX Designer',
    department: 'Design',
    joiningDate: '2021-09-22',
    status: 'on_leave',
    salary: 80000,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '5',
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@company.com',
    phone: '(555) 876-5432',
    position: 'DevOps Engineer',
    department: 'Engineering',
    joiningDate: '2022-03-05',
    status: 'active',
    salary: 92000,
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '6',
    firstName: 'Sarah',
    lastName: 'Davis',
    email: 'sarah.davis@company.com',
    phone: '(555) 345-6789',
    position: 'Marketing Specialist',
    department: 'Marketing',
    joiningDate: '2021-11-15',
    status: 'active',
    salary: 75000,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

// Mock Attendance
export const attendance = [
  {
    id: '1',
    employeeId: '1',
    date: formatDate(today),
    checkIn: '09:02:15',
    checkOut: '17:30:45',
    status: 'present',
  },
  {
    id: '2',
    employeeId: '2',
    date: formatDate(today),
    checkIn: '08:55:10',
    checkOut: '18:05:22',
    status: 'present',
  },
  {
    id: '3',
    employeeId: '3',
    date: formatDate(today),
    checkIn: '09:15:33',
    checkOut: '17:45:18',
    status: 'late',
    notes: 'Traffic delay',
  },
  {
    id: '4',
    employeeId: '5',
    date: formatDate(today),
    checkIn: '08:45:12',
    checkOut: '17:50:39',
    status: 'present',
  },
  {
    id: '5',
    employeeId: '6',
    date: formatDate(today),
    checkIn: '09:05:27',
    checkOut: '17:30:11',
    status: 'present',
  },
  {
    id: '6',
    employeeId: '4',
    date: formatDate(today),
    checkIn: '',
    checkOut: '',
    status: 'absent',
    notes: 'On approved leave',
  },
];

// Mock Leave Requests
export const leaves = [
  {
    id: '1',
    employeeId: '4',
    startDate: formatDate(today),
    endDate: formatDate(subDays(today, -3)),
    type: 'annual',
    status: 'approved',
    reason: 'Family vacation',
    approvedBy: '2',
    approvedAt: formatDateTime(subDays(today, 5)),
  },
  {
    id: '2',
    employeeId: '1',
    startDate: formatDate(subDays(today, -5)),
    endDate: formatDate(subDays(today, -7)),
    type: 'annual',
    status: 'pending',
    reason: 'Personal time off',
  },
  {
    id: '3',
    employeeId: '3',
    startDate: formatDate(subDays(today, -10)),
    endDate: formatDate(subDays(today, -10)),
    type: 'sick',
    status: 'approved',
    reason: 'Doctor appointment',
    approvedBy: '2',
    approvedAt: formatDateTime(subDays(today, 12)),
  },
];

// Mock Payroll
export const payrolls = [
  {
    id: '1',
    employeeId: '1',
    period: '2023-04',
    baseSalary: 95000 / 12,
    bonus: 1000,
    deductions: 1200,
    netSalary: (95000 / 12) + 1000 - 1200,
    status: 'paid',
    processedAt: formatDateTime(subDays(today, 15)),
  },
  {
    id: '2',
    employeeId: '2',
    period: '2023-04',
    baseSalary: 85000 / 12,
    bonus: 500,
    deductions: 980,
    netSalary: (85000 / 12) + 500 - 980,
    status: 'paid',
    processedAt: formatDateTime(subDays(today, 15)),
  },
  {
    id: '3',
    employeeId: '3',
    period: '2023-04',
    baseSalary: 90000 / 12,
    bonus: 0,
    deductions: 1050,
    netSalary: (90000 / 12) - 1050,
    status: 'paid',
    processedAt: formatDateTime(subDays(today, 15)),
  },
];

// Mock Candidates
export const candidates = [
  {
    id: '1',
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@email.com',
    phone: '(555) 444-3333',
    position: 'Full Stack Developer',
    status: 'interview',
    source: 'LinkedIn',
    appliedAt: formatDateTime(subDays(today, 10)),
  },
  {
    id: '2',
    firstName: 'Taylor',
    lastName: 'Reid',
    email: 'taylor.reid@email.com',
    phone: '(555) 666-7777',
    position: 'UX Designer',
    status: 'screening',
    source: 'Indeed',
    appliedAt: formatDateTime(subDays(today, 5)),
  },
  {
    id: '3',
    firstName: 'Jordan',
    lastName: 'Casey',
    email: 'jordan.casey@email.com',
    phone: '(555) 888-9999',
    position: 'DevOps Engineer',
    status: 'applied',
    source: 'Referral',
    appliedAt: formatDateTime(subDays(today, 2)),
  },
];

// Mock Departments
export const departments = [
  {
    id: '1',
    name: 'Engineering',
    managerId: '1',
    employeeCount: 12,
  },
  {
    id: '2',
    name: 'Human Resources',
    managerId: '2',
    employeeCount: 4,
  },
  {
    id: '3',
    name: 'Product',
    managerId: '3',
    employeeCount: 6,
  },
  {
    id: '4',
    name: 'Design',
    managerId: '4',
    employeeCount: 5,
  },
  {
    id: '5',
    name: 'Marketing',
    managerId: '6',
    employeeCount: 7,
  },
];

// Mock Notifications
export const notifications = [
  {
    id: '1',
    userId: '2',
    title: 'Leave Request',
    message: 'John Doe has requested leave from May 10 to May 12',
    type: 'info',
    read: false,
    createdAt: formatDateTime(subDays(today, 1)),
  },
  {
    id: '2',
    userId: '2',
    title: 'New Candidate',
    message: 'A new candidate has applied for the UX Designer position',
    type: 'info',
    read: true,
    createdAt: formatDateTime(subDays(today, 2)),
  },
  {
    id: '3',
    userId: '2',
    title: 'Payroll Processing',
    message: 'May payroll processing is due in 3 days',
    type: 'warning',
    read: false,
    createdAt: formatDateTime(subDays(today, 3)),
  },
];

// Find employee by ID
export const findEmployeeById = (id) => {
  return employees.find(employee => employee.id === id);
};

// Analytics Data
export const analyticsData = {
  employeesByDepartment: {
    labels: departments.map(dept => dept.name),
    datasets: [
      {
        label: 'Employees',
        data: departments.map(dept => dept.employeeCount),
        backgroundColor: [
          'rgba(10, 132, 255, 0.8)',
          'rgba(48, 176, 199, 0.8)',
          'rgba(191, 90, 242, 0.8)',
          'rgba(50, 215, 75, 0.8)',
          'rgba(255, 159, 10, 0.8)',
        ],
      },
    ],
  },
  attendanceStats: {
    labels: ['Present', 'Late', 'Absent', 'Half Day'],
    datasets: [
      {
        label: 'Today\'s Attendance',
        data: [
          attendance.filter(a => a.status === 'present').length,
          attendance.filter(a => a.status === 'late').length,
          attendance.filter(a => a.status === 'absent').length,
          attendance.filter(a => a.status === 'half_day').length,
        ],
        backgroundColor: [
          'rgba(50, 215, 75, 0.8)',
          'rgba(255, 159, 10, 0.8)',
          'rgba(255, 69, 58, 0.8)',
          'rgba(191, 90, 242, 0.8)',
        ],
      },
    ],
  },
  recruitmentStats: {
    labels: ['Applied', 'Screening', 'Interview', 'Technical', 'Offer', 'Hired', 'Rejected'],
    datasets: [
      {
        label: 'Candidates',
        data: [3, 2, 1, 0, 0, 0, 1],
        backgroundColor: 'rgba(10, 132, 255, 0.8)',
      },
    ],
  },
  monthlySalaryExpense: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Total Salary Expense',
        data: [42500, 43000, 43500, 44000, 44500, 45000],
        borderColor: 'rgb(10, 132, 255)',
        tension: 0.3,
        fill: false,
      },
    ],
  },
};