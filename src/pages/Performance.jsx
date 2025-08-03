import React, { useEffect, useState } from 'react';
import { Calendar, Users, BarChart3, BadgeCheck, Search } from 'lucide-react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function Performance() {
  const [meetings, setMeetings] = useState([]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [participants, setParticipants] = useState('');

  const performanceData = {
    labels: ['Productivity', 'Quality', 'Teamwork', 'Initiative', 'Communication'],
    datasets: [
      {
        label: 'John Doe',
        data: [4.5, 4.2, 3.8, 4.0, 3.5],
        backgroundColor: 'rgba(10, 132, 255, 0.2)',
        borderColor: 'rgba(10, 132, 255, 1)',
        borderWidth: 2,
      },
      {
        label: 'Team Average',
        data: [3.8, 3.9, 4.0, 3.7, 3.6],
        backgroundColor: 'rgba(50, 215, 75, 0.2)',
        borderColor: 'rgba(50, 215, 75, 1)',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    scales: {
      r: {
        beginAtZero: true,
        max: 5,
      },
    },
    plugins: {
      legend: {
        position: 'top',
      },
    },
    maintainAspectRatio: false,
  };

  // Fetch all meetings
  const fetchMeetings = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/meetings/getall');
      const data = await res.json();
      setMeetings(data);
    } catch (err) {
      console.error('Failed to fetch meetings', err);
    }
  };

  // Submit meeting form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { date, time, participants: Number(participants) };

    try {
      const res = await fetch('http://localhost:8080/api/meetings/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setDate('');
        setTime('');
        setParticipants('');
        fetchMeetings(); // refresh list
        alert('Meeting scheduled successfully!');
      } else {
        alert('Failed to schedule meeting');
      }
    } catch (error) {
      console.error('Error saving meeting:', error);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Performance Management</h1>
          <p className="text-sm text-gray-500">Track employee performance</p>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="bg-white p-5 rounded-xl shadow-sm h-80">
        <Radar data={performanceData} options={chartOptions} />
      </div>

      {/* Meeting Scheduling Form */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Schedule a Meeting</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Time</label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Participants</label>
            <input
              type="number"
              min="1"
              required
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Schedule
          </button>
        </form>
      </div>

      {/* Scheduled Meetings Display */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Scheduled Meetings</h2>
        {meetings.length === 0 ? (
          <p className="text-sm text-gray-500">No meetings scheduled.</p>
        ) : (
          <ul className="space-y-2">
            {meetings.map((meeting) => (
              <li
                key={meeting.id}
                className="border p-3 rounded-md text-sm flex justify-between"
              >
                📅 <strong>{meeting.date}</strong> | 🕒 <strong>{meeting.time}</strong> | 👥{' '}
                <strong>{meeting.participants}</strong> participants
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Performance;
