import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  Users,
  Clock,
  UserCheck,
  FileText,
  Menu
} from 'lucide-react';

import axios from 'axios';

import StatCard from '../components/dashboard/StatCard';
import EmployeeChart from '../components/dashboard/EmployeeChart';
import AttendanceOverview from '../components/dashboard/AttendanceOverview';
import RecentActivity from '../components/dashboard/RecentActivity';
import Sidebar from '../components/layout/Sidebar';

import { leaves, notifications, analyticsData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [presentCount, setPresentCount] = useState(0);
  const [onLeaveCount, setOnLeaveCount] = useState(0);

  useEffect(() => {
    // Fetch total employee count
    axios.get("http://localhost:8080/api/employees/count")
      .then(res => setEmployeeCount(res.data))
      .catch(err => console.error("Failed to fetch employee count", err));

    // Fetch today's attendance counts
    axios.get("http://localhost:8080/api/attendance/counts")
      .then(res => {
        setPresentCount(res.data.present);
        setOnLeaveCount(res.data.onLeave);
      })
      .catch(err => console.error("Failed to fetch attendance counts", err));
  }, []);

  const pendingLeaves = leaves.filter(l => l.status === 'pending').length;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', align: 'end', labels: { boxWidth: 15, usePointStyle: true, pointStyle: 'circle' }},
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#111827',
        bodyColor: '#4B5563',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: context => {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            if (context.parsed.y != null) {
              label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
                         .format(context.parsed.y);
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { borderDash: [2], color: 'rgba(0,0,0,0.1)' }, ticks: { callback: v => '$' + v.toLocaleString() } }
    },
    elements: { line: { tension: 0.3 }, point: { radius: 4, hoverRadius: 6 } }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col w-0">
        <div className="lg:hidden flex items-center justify-between bg-white px-4 py-3 shadow-md">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">Dashboard</h1>
        </div>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="hidden lg:block">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back! Here's an overview of your HR operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <StatCard title="Total Employees" value={employeeCount} icon={<Users size={22} />} change="5.2" changeType="increase" bgColor="bg-blue-50" iconColor="text-blue-500" />
            <StatCard title="Present Today" value={presentCount} icon={<Clock size={22} />} change="2.1" changeType="increase" bgColor="bg-green-50" iconColor="text-green-500" />
            <StatCard title="On Leave" value={onLeaveCount} icon={<UserCheck size={22} />} change="0.8" changeType="decrease" bgColor="bg-amber-50" iconColor="text-amber-500" />
            <StatCard title="Pending Approvals" value={pendingLeaves} icon={<FileText size={22} />} bgColor="bg-purple-50" iconColor="text-purple-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="col-span-1 lg:col-span-2 bg-white rounded-xl shadow-sm p-5">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Salary Expense</h3>
              <div className="h-64">
                <Line data={analyticsData.monthlySalaryExpense} options={chartOptions} />
              </div>
            </div>
            <AttendanceOverview data={analyticsData.attendanceStats} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1">
              <EmployeeChart data={analyticsData.employeesByDepartment} />
            </div>
            <div className="lg:col-span-2">
              <RecentActivity activities={notifications} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
