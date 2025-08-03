import React, { useState, useEffect } from 'react';
import { ArrowRight, UserPlus, Search, Filter, X, Pencil, Trash2 } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Recruitment() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editJobId, setEditJobId] = useState(null);
  const [newJob, setNewJob] = useState({
    title: '', department: '', location: '', email: '',
  });
  const [postedJobs, setPostedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    fetch("http://localhost:8080/api/jobs/all")
      .then((res) => res.json())
      .then((data) => setPostedJobs(data))
      .catch((err) => console.error("Error fetching jobs:", err));
  };

  const handleInputChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    const jobPayload = {
      jobTitle: newJob.title,
      department: newJob.department,
      location: newJob.location,
      contactEmail: newJob.email
    };

    try {
      const url = editMode
        ? `http://localhost:8080/api/jobs/update/${editJobId}`
        : "http://localhost:8080/api/jobs/save";
      const method = editMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobPayload),
      });

      if (!response.ok) throw new Error("Failed to submit job");

      fetchJobs();
      setShowModal(false);
      setEditMode(false);
      setNewJob({ title: '', department: '', location: '', email: '' });
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  const handleEdit = (job) => {
    setNewJob({
      title: job.jobTitle,
      department: job.department,
      location: job.location,
      email: job.contactEmail,
    });
    setEditJobId(job.id);
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/jobs/delete/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  const departments = [...new Set(postedJobs.map(job => job.department))];

  const filteredJobs = postedJobs.filter(job => {
    const matchTitle = job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchDept = departmentFilter === '' || job.department === departmentFilter;
    return matchTitle && matchDept;
  });

  const chartData = {
    labels: ['Applied', 'Screening', 'Interview', 'Technical', 'Offer', 'Hired', 'Rejected'],
    datasets: [
      {
        data: [3, 2, 1, 0, 0, 0, 1],
        backgroundColor: [
          'rgba(10, 132, 255, 0.8)',
          'rgba(191, 90, 242, 0.8)',
          'rgba(99, 102, 241, 0.8)',
          'rgba(20, 184, 166, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(255, 69, 58, 0.8)',
        ],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, grid: { borderDash: [2], color: 'rgba(0, 0, 0, 0.1)' } }
    },
    barThickness: 30,
    borderRadius: 4,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recruitment</h1>
          <p className="mt-1 text-sm text-gray-500">Manage job openings and candidate applications</p>
        </div>
        <button
          onClick={() => { setShowModal(true); setEditMode(false); setNewJob({ title: '', department: '', location: '', email: '' }); }}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md">
          <UserPlus size={16} className="mr-2" /> Post New Job
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative w-full sm:w-1/2">
          <input list="jobTitles" type="text" placeholder="Search job title..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500" />
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <datalist id="jobTitles">{postedJobs.map((job, i) => (<option key={i} value={job.jobTitle} />))}</datalist>
        </div>

        <div className="relative w-full sm:w-1/3">
          <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)} className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg bg-white w-full">
            <option value="">All Departments</option>
            {departments.map((dept, idx) => (<option key={idx} value={dept}>{dept}</option>))}
          </select>
          <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl p-6 relative">
            <button onClick={() => setShowModal(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"><X size={20} /></button>
            <h2 className="text-xl font-semibold mb-4">{editMode ? 'Edit Job' : 'Post New Job'}</h2>
            <form onSubmit={handleJobSubmit} className="space-y-4">
              <input name="title" type="text" value={newJob.title} onChange={handleInputChange} required placeholder="Job Title" className="w-full border p-2 rounded" />
              <input name="department" type="text" value={newJob.department} onChange={handleInputChange} required placeholder="Department" className="w-full border p-2 rounded" />
              <input name="location" type="text" value={newJob.location} onChange={handleInputChange} required placeholder="Location" className="w-full border p-2 rounded" />
              <input name="email" type="email" value={newJob.email} onChange={handleInputChange} required placeholder="Contact Email" className="w-full border p-2 rounded" />
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">{editMode ? 'Update' : 'Submit'}</button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Candidate Pipeline</h3>
        <div className="h-64"><Bar data={chartData} options={chartOptions} /></div>
      </div>

      {filteredJobs.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Posted Jobs</h3>
          <ul className="divide-y divide-gray-200">
            {filteredJobs.map((job, index) => (
              <li key={index} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-900">{job.jobTitle}</p>
                  <p className="text-sm text-gray-500">{job.department} — {job.location}</p>
                  <p className="text-sm text-blue-600">{job.contactEmail}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(job)} className="text-blue-600 hover:text-blue-800"><Pencil size={18} /></button>
                  <button onClick={() => handleDelete(job.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Recruitment;