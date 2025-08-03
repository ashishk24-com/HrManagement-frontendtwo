import React from 'react';
// Assuming lucide-react is available for icons if needed, but not directly used in this basic layout.
// import { Users, Lightbulb, TrendingUp } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-inter">
      <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 lg:p-10 w-full max-w-5xl">
        {/* About Us Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our story, mission, and the dedicated team behind our success.
          </p>
        </div>

        {/* Our Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div className="md:order-2">
            <img
              src="https://placehold.co/600x400/87CEEB/FFFFFF?text=Our+Story"
              alt="Our Story"
              className="rounded-lg shadow-md w-full h-auto object-cover"
              onError={(e) => {
                e.target.onerror = null; // prevents infinite loop
                e.target.src = "https://placehold.co/600x400/87CEEB/FFFFFF?text=Image+Unavailable";
              }}
            />
          </div>
          <div className="md:order-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in [Year], our company started with a simple vision: to [mention initial vision/problem solved].
              From humble beginnings, we've grown into a leading provider of [your industry/service],
              driven by innovation and a commitment to excellence. We believe in [core belief] and strive to [key objective].
            </p>
            <p className="text-gray-700 leading-relaxed">
              Over the years, we've achieved numerous milestones, thanks to our dedicated team and the trust of our customers.
              Our journey has been one of continuous learning and adaptation, always with the goal of serving you better.
            </p>
          </div>
        </div>

        {/* Mission and Vision Section */}
        <div className="mb-12">
          <div className="bg-blue-600 text-white rounded-lg p-8 shadow-md">
            <h2 className="text-3xl font-bold mb-4 text-center">Our Mission & Vision</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-3 flex items-center">
                  {/* <Lightbulb className="w-6 h-6 mr-2 text-blue-200" /> */}
                  Our Mission
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  To empower individuals and businesses with cutting-edge [products/services] that foster growth,
                  efficiency, and success. We are dedicated to delivering exceptional value and fostering lasting relationships.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3 flex items-center">
                  {/* <TrendingUp className="w-6 h-6 mr-2 text-blue-200" /> */}
                  Our Vision
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  To be the global leader in [your industry/niche], recognized for our innovation, integrity,
                  and unwavering commitment to customer satisfaction. We envision a future where [positive impact].
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Team Section (Placeholder) */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Meet Our Team</h2>
          <p className="text-gray-700 max-w-xl mx-auto mb-8">
            Our team is composed of passionate experts dedicated to bringing our vision to life.
            Each member brings unique skills and a shared commitment to excellence.
          </p>
          {/* You would typically loop through team members here */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Example Team Member Card */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <img
                src="https://placehold.co/150x150/A0AEC0/FFFFFF?text=Team+Member"
                alt="Team Member Name"
                className="rounded-full w-24 h-24 mx-auto mb-4 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/150x150/A0AEC0/FFFFFF?text=No+Image";
                }}
              />
              <h3 className="text-xl font-semibold text-gray-800">John Doe</h3>
              <p className="text-blue-600 text-sm">CEO & Founder</p>
              <p className="text-gray-600 text-sm mt-2">Passionate about innovation and leadership.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <img
                src="https://placehold.co/150x150/A0AEC0/FFFFFF?text=Team+Member"
                alt="Team Member Name"
                className="rounded-full w-24 h-24 mx-auto mb-4 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/150x150/A0AEC0/FFFFFF?text=No+Image";
                }}
              />
              <h3 className="text-xl font-semibold text-gray-800">Jane Smith</h3>
              <p className="text-blue-600 text-sm">Head of Product</p>
              <p className="text-gray-600 text-sm mt-2">Dedicated to creating user-centric solutions.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <img
                src="https://placehold.co/150x150/A0AEC0/FFFFFF?text=Team+Member"
                alt="Team Member Name"
                className="rounded-full w-24 h-24 mx-auto mb-4 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/150x150/A0AEC0/FFFFFF?text=No+Image";
                }}
              />
              <h3 className="text-xl font-semibold text-gray-800">Peter Jones</h3>
              <p className="text-blue-600 text-sm">Lead Developer</p>
              <p className="text-gray-600 text-sm mt-2">Crafting robust and scalable software.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <img
                src="https://placehold.co/150x150/A0AEC0/FFFFFF?text=Team+Member"
                alt="Team Member Name"
                className="rounded-full w-24 h-24 mx-auto mb-4 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/150x150/A0AEC0/FFFFFF?text=No+Image";
                }}
              />
              <h3 className="text-xl font-semibold text-gray-800">Emily White</h3>
              <p className="text-blue-600 text-sm">Marketing Manager</p>
              <p className="text-gray-600 text-sm mt-2">Connecting our vision with the world.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;