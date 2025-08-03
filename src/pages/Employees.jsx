import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, X, Trash2, Pencil, Mail, Phone } from 'lucide-react';

function Employees() {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [employeeList, setEmployeeList] = useState([]);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [department, setDepartment] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('Active');
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/employees/all')
      .then(res => res.json())
      .then(data => setEmployeeList(data))
      .catch(err => console.error('Failed to load employees', err));
  }, []);

  const departments = [...new Set(employeeList.map(emp => emp.department).filter(Boolean))];

 const filteredEmployees = employeeList.filter(emp => {
  const first = emp.firstName ? emp.firstName.toLowerCase() : '';
  const last = emp.lastName ? emp.lastName.toLowerCase() : '';
  const fullName = `${first} ${last}`;
  const nameMatch = fullName.includes(searchTerm.toLowerCase());
  const deptMatch = !departmentFilter || emp.department === departmentFilter;
  return nameMatch && deptMatch;
});


  const handleSaveEmployee = async (e) => {
    e.preventDefault();

    const employeePayload = {
      firstName,
      lastName,
      department,
      email,
      mobileNumber,
      status
    };

    const formData = new FormData();
    formData.append("employee", JSON.stringify(employeePayload));
    if (image) formData.append("image", image);

    const url = editId
      ? `http://localhost:8080/api/employees/update/${editId}`
      : 'http://localhost:8080/api/employees/save';

    try {
      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        body: formData
      });

      if (!response.ok) throw new Error("Failed to save employee");
      const savedEmployee = await response.json();

      if (editId) {
        setEmployeeList(prev => prev.map(emp => emp.id === editId ? savedEmployee : emp));
      } else {
        setEmployeeList(prev => [...prev, savedEmployee]);
      }

      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error saving employee:', error);
      alert('Error saving employee');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    try {
      await fetch(`http://localhost:8080/api/employees/delete/${id}`, { method: "DELETE" });
      setEmployeeList(prev => prev.filter(emp => emp.id !== id));
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  const openEditModal = (emp) => {
    setEditId(emp.id);
    setFirstName(emp.firstName);
    setLastName(emp.lastName);
    setDepartment(emp.department);
    setMobileNumber(emp.mobileNumber);
    setEmail(emp.email);
    setStatus(emp.status);
    setShowModal(true);
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setDepartment('');
    setMobileNumber('');
    setEmail('');
    setStatus('Active');
    setImage(null);
    setEditId(null);
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Employees</h1>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center">
          <Plus className="mr-2" /> Add Employee
        </button>
      </div>

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Departments</option>
          {departments.map((dept, idx) => (
            <option key={idx} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map(emp => (
          <div key={emp.id} className="bg-white shadow-lg rounded-xl p-4 relative">
            <img
              src={`data:image/jpeg;base64,${emp.imageBase64}`}
              alt="Employee"
              className="w-20 h-20 object-cover rounded-full mb-4 border"
            />
            <h2 className="text-lg font-semibold">{emp.firstName} {emp.lastName}</h2>
            <p className="text-gray-600">{emp.department}</p>
            <p className="text-sm text-gray-500"><Mail className="inline mr-1" size={14} />{emp.email}</p>
            <p className="text-sm text-gray-500"><Phone className="inline mr-1" size={14} />{emp.mobileNumber}</p>
            <p className="text-xs text-blue-600 font-medium mt-1">Status: {emp.status}</p>

            <div className="mt-3 flex gap-3">
              <button
                onClick={() => openEditModal(emp)}
                className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
              >
                <Pencil size={16} className="mr-1" /> Edit
              </button>
              <button
                onClick={() => handleDelete(emp.id)}
                className="text-red-600 hover:text-red-800 flex items-center text-sm"
              >
                <Trash2 size={16} className="mr-1" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg relative">
            <button onClick={() => setShowModal(false)} className="absolute top-3 right-3">
              <X />
            </button>
            <h2 className="text-xl font-bold mb-4">{editId ? 'Edit Employee' : 'Add Employee'}</h2>
            <form onSubmit={handleSaveEmployee} className="space-y-3">
              <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full border p-2 rounded" required />
              <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full border p-2 rounded" required />
              <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} className="w-full border p-2 rounded" required />
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-2 rounded" required />
              <input type="text" placeholder="Mobile Number" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} className="w-full border p-2 rounded" required />
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border p-2 rounded">
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Terminated">Terminated</option>
              </select>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="w-full" />
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                {editId ? 'Update' : 'Save'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;
