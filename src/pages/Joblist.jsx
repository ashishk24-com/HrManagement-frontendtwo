// src/pages/JobList.jsx
import React from 'react';
// Assuming lucide-react is available for icons.
import { Briefcase, MapPin, DollarSign } from 'lucide-react';

function App() {
  // Sample job data - in a real app, this would come from an API
  const jobListings = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      salary: '$120,000 - $160,000',
      description: 'We are seeking a highly motivated Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining high-performance web applications.'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'Innovate Labs',
      location: 'New York, NY',
      salary: '$100,000 - $140,000',
      description: 'As a Product Manager, you will lead the product lifecycle from ideation to launch, working closely with engineering, design, and marketing teams.'
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      company: 'Creative Agency',
      location: 'Remote',
      salary: '$80,000 - $110,000',
      description: 'We are looking for a talented UX/UI Designer to create intuitive and engaging user experiences for our digital products. A strong portfolio is a must.'
    },
    {
      id: 4,
      title: 'Marketing Specialist',
      company: 'Global Marketing Co.',
      location: 'Chicago, IL',
      salary: '$60,000 - $80,000',
      description: 'Join our marketing team and help us develop and execute comprehensive marketing strategies to drive brand awareness and lead generation.'
    }
  ];

  const handleApply = (jobTitle) => {
    // In a real application, this would redirect to an application form or open a modal
    alert(`You clicked "Apply Now" for ${jobTitle}!`); // Using alert for demo
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-inter">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-xl p-6 sm:p-8 lg:p-10">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Current Job Openings</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore exciting career opportunities and join our growing team!
          </p>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {jobListings.map(job => (
            <div key={job.id} className="bg-gray-50 rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200 ease-in-out">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h2>
              <p className="text-blue-600 font-semibold mb-3">{job.company}</p>
              <div className="flex items-center text-gray-600 text-sm mb-2">
                <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center text-gray-600 text-sm mb-4">
                <DollarSign className="w-4 h-4 mr-2 text-gray-500" />
                <span>{job.salary}</span>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">{job.description}</p>
              <button
                onClick={() => handleApply(job.title)}
                className="inline-flex items-center px-5 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Call to Action (Optional) */}
        <div className="text-center mt-12 p-6 bg-blue-100 rounded-lg shadow-inner">
          <p className="text-lg text-blue-800 mb-4">
            Don't see what you're looking for? Join our talent network to receive updates on future opportunities.
          </p>
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-blue-700 bg-blue-200 hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out">
            Join Talent Network
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;