import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import Recruitment from './pages/Recruitment';
import Performance from './pages/Performance';
import Settings from './pages/Settings';
import About from './pages/About';
import Contact from './pages/contact';
import JobList from './pages/JobList';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />

        <Routes>
          
          <Route path="/" element={
            <>
              {/* Hero Section */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                      We Gave That You Needed
                    </h1>
                    <p className="text-lg text-gray-600 mb-6">
                      Find your dream job with our extensive job listings. We connect talented professionals with leading companies worldwide.
                    </p>
                    <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-secondary transition">
                      Learn More
                    </button>
                  </div>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
                      alt="Team working together"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Services Section */}
              <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                      We're Not Only Hire,<br />
                      But Also Build Relationships
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                      <div key={index} className="p-6 border rounded-lg hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                        <p className="text-gray-600">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Our Services Section */}
              <Services />

              <Footer />
            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/Dashboard" element={<Dashboard />} />
         <Route path="/employees" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/settings" element={<Settings />} />
           <Route path="/about" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
           <Route path="/joblist" element={<JobList />} />
        </Routes>
      </div>
</Router>


        























  );
}

const services = [
  {
    title: "Recruitment",
    description: "Find the perfect candidate for your organization with our comprehensive recruitment services."
  },
  {
    title: "HR Outsourcing",
    description: "Let us handle your HR needs while you focus on growing your business."
  },
  {
    title: "HR Consulting",
    description: "Get expert advice on HR strategy, policy development, and workplace culture."
  }
];

export default App;
