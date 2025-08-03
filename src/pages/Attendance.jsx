import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, subDays } from 'date-fns';
import axios from 'axios';

function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('attendance');
  const [allEmployees, setAllEmployees] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [newAttendance, setNewAttendance] = useState({});
  const [showForm, setShowForm] = useState(false);

  const formattedDate = format(selectedDate, 'MMMM d, yyyy');
  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, [selectedDate]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/attendance/employees");
      setAllEmployees(res.data);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/attendance/by-date/${selectedDateStr}`);
      setAttendanceRecords(res.data);
    } catch (error) {
      console.error("Failed to fetch attendance", error);
    }
  };

  const submitAttendance = async () => {
    try {
      const records = Object.entries(newAttendance).map(([id, value]) => ({
        employee: { id: parseInt(id) },
        date: selectedDateStr,
        checkInTime: value.checkIn,
        checkOutTime: value.checkOut,
        status: value.status
      }));
      await axios.post("http://localhost:8080/api/attendance/bulk", records);
      alert("Attendance submitted!");
      setNewAttendance({});
      setShowForm(false);
      fetchAttendance();
    } catch (error) {
      console.error("Failed to submit attendance", error);
    }
  };

  const goToPreviousDay = () => setSelectedDate(subDays(selectedDate, 1));
  const goToNextDay = () => setSelectedDate(addDays(selectedDate, 1));

  const statusStyles = {
    present: 'bg-green-100 text-green-800',
    late: 'bg-amber-100 text-amber-800',
    absent: 'bg-red-100 text-red-800',
    half_day: 'bg-purple-100 text-purple-800',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
          <p className="mt-1 text-sm text-gray-500">Track employee attendance</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('attendance')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'attendance'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Clock size={16} className="mr-2 inline" />
              Attendance
            </button>
          </nav>
        </div>

        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button onClick={goToPreviousDay} className="p-2 rounded-full hover:bg-gray-100">
                <ChevronLeft size={20} />
              </button>
              <div className="text-lg font-semibold">{formattedDate}</div>
              <button onClick={goToNextDay} className="p-2 rounded-full hover:bg-gray-100">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="mb-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {showForm ? 'Hide Attendance Form' : 'Mark Attendance'}
            </button>
          </div>

          {showForm && (
            <div className="space-y-4">
              {allEmployees.map(emp => (
                <div key={emp.id} className="grid grid-cols-5 gap-4 items-center border p-3 rounded shadow-sm">
                  <span className="text-gray-800 font-medium col-span-1">{emp.firstName} {emp.lastName}</span>

                  <input
                    type="time"
                    className="border rounded p-1 col-span-1"
                    value={newAttendance[emp.id]?.checkIn || ''}
                    onChange={e =>
                      setNewAttendance(prev => ({
                        ...prev,
                        [emp.id]: {
                          ...prev[emp.id],
                          checkIn: e.target.value
                        }
                      }))
                    }
                  />

                  <input
                    type="time"
                    className="border rounded p-1 col-span-1"
                    value={newAttendance[emp.id]?.checkOut || ''}
                    onChange={e =>
                      setNewAttendance(prev => ({
                        ...prev,
                        [emp.id]: {
                          ...prev[emp.id],
                          checkOut: e.target.value
                        }
                      }))
                    }
                  />

                  <select
                    className="border rounded p-1 col-span-1"
                    value={newAttendance[emp.id]?.status || ''}
                    onChange={e =>
                      setNewAttendance(prev => ({
                        ...prev,
                        [emp.id]: {
                          ...prev[emp.id],
                          status: e.target.value
                        }
                      }))
                    }
                  >
                    <option value="">Status</option>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="half_day">Half Day</option>
                    <option value="late">Late</option>
                  </select>
                </div>
              ))}
              <button
                onClick={submitAttendance}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Submit Attendance
              </button>
            </div>
          )}

          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Recorded Attendance</h2>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr className="bg-gray-50">
                      {['Employee', 'Check In', 'Check Out', 'Status'].map((h, i) => (
                        <th key={i} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {attendanceRecords.map(r => (
                      <tr key={r.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {r.employee?.firstName} {r.employee?.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {r.checkInTime || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {r.checkOutTime || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            statusStyles[r.status] || 'bg-gray-100 text-gray-800'
                          }`}>
                            {r.status || '-'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {attendanceRecords.length === 0 && (
                <div className="text-center py-8">
                  <Users size={40} className="mx-auto text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No attendance records</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    There are no attendance records for this date.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
