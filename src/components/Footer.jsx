import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">HIREHUB</h3>
            <p className="text-gray-300">
              Duis auctrud sint ex irewieris facilisis. Morbi tempus est sed et tempor tortor. Donec lacinia quam at ipsum tempor, sit amet dolor placerat id.
            </p>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Somewhere St. Our City</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>hello@HIREHUB.com</span>
              </li>
            </ul>
          </div>

          {/* Other Pages */}
          <div>
            <h3 className="text-xl font-bold mb-4">Other Pages</h3>
            <ul className="space-y-2">
              <li><a href="/privacy" className="hover:text-gray-300">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-gray-300">Terms of Service</a></li>
              <li><a href="/careers" className="hover:text-gray-300">Careers</a></li>
              <li><a href="/credits" className="hover:text-gray-300">Credits</a></li>
            </ul>
          </div>

          {/* Our Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Contact</h3>
            <ul className="space-y-2">
              <li>Call: (123) 456 789</li>
              <li>290A Chaucer Court</li>
              <li>Plano, Texas</li>
              <li>info@HIREHUB.com</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p>Copyright © 2024 HIREHUB | Powered by HIREHUB</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;