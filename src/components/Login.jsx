import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginModal = () => {
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate();

  // State to hold email and password inputs
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // Update state on input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const response = await fetch('http://localhost:8080/api/users/login', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(loginData),
  //     });

  //     if (response.ok) {
  //       const data = await response.json();
  //       // Optionally store token or user info, e.g. localStorage.setItem('token', data.token);
  //       alert('Login successful!');
  //       navigate('/dashboard');
  //     } else {
  //       alert('Login failed: Invalid email or password');
  //     }
  //   } catch (error) {
  //     alert('Network error: ' + error.message);
  //   }
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('http://localhost:8080/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginData),
    });

    if (response.ok) {
      const text = await response.text();  // parse as plain text
      alert(text);  // show login message
      navigate('/dashboard');
    } else {
      const text = await response.text();
      alert('Login failed: ' + text);
    }
  } catch (error) {
    alert('Network error: ' + error.message);
  }
};

  return (
    <>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative bg-white max-w-md w-full p-8 rounded-xl shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-500 text-2xl hover:text-red-500"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 text-sm mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="password" className="block text-gray-700 text-sm mb-1">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginModal;
