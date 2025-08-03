import React from 'react';

const Services = () => {
  const services = [
    {
      icon: "👥",
      title: "HR Outsourcing",
      description: "Comprehensive HR management solutions tailored to your needs"
    },
    {
      icon: "🌍",
      title: "Global Recruitment",
      description: "Access to worldwide talent pool and recruitment services"
    },
    {
      icon: "👔",
      title: "Executive Search",
      description: "Finding top-tier leadership talent for your organization"
    },
    {
      icon: "📊",
      title: "Workforce Solutions",
      description: "Strategic workforce planning and management"
    },
    {
      icon: "🏠",
      title: "Remote Worker Service",
      description: "Supporting and managing remote workforce effectively"
    },
    {
      icon: "📈",
      title: "HR Consulting",
      description: "Expert advice on HR strategy and organizational development"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;