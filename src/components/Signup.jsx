import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigation hook

const SignupModal = () => {
  const navigate = useNavigate(); // Initialize navigate

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    gender: '',
    dob: '',
    address: '',
    department: '',
    role: '',
    joiningDate: '',
  });

  const [showModal, setShowModal] = useState(true);

  // Update form data on input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Submit form data to backend API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/api/users/register', {  // Replace URL if needed
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Registration successful!');
        setShowModal(false);
        navigate('/dashboard'); // Redirect to dashboard or desired page
      } else {
        const errorData = await response.json();
        alert('Signup failed: ' + (errorData.message || JSON.stringify(errorData)));
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };

  return (
    <>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full p-8 overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-500 text-2xl hover:text-red-500"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Sign Up</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['fullName', 'FullName', 'text'],
                ['email', 'Email', 'email'],
                ['password', 'Password', 'password'],
                ['phoneNumber', 'PhoneNumber', 'tel'],
                ['dob', 'Date of Birth', 'date'],
                ['department', 'Department', 'text'],
                ['role', 'Role', 'text'],
                ['joiningDate', 'Joining Date', 'date'],
              ].map(([id, label, type]) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-gray-700 text-sm mb-1">
                    {label}
                  </label>
                  <input
                    type={type}
                    id={id}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                    placeholder={`Enter ${label.toLowerCase()}`}
                    value={formData[id]}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="gender" className="block text-gray-700 text-sm mb-1">Gender</label>
                <select
                  id="gender"
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-gray-700 text-sm mb-1">Address</label>
                <textarea
                  id="address"
                  rows="2"
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default SignupModal;
