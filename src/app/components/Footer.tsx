import { Facebook, Twitter, Instagram, Linkedin, Globe } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                UZ
              </div>
              <span className="text-xl font-bold">FreelanceHub</span>
            </div>
            <p className="text-sm">
              Connecting talented Uzbek freelancers with opportunities across the globe.
            </p>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">About</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#how" className="hover:text-blue-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#jobs" className="hover:text-blue-400 transition-colors">
                  Jobs
                </a>
              </li>
              <li>
                <a href="#freelancers" className="hover:text-blue-400 transition-colors">
                  Freelancers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Language */}
          <div>
            <h3 className="text-white font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter size={20} strokeWidth={1.5} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin size={20} strokeWidth={1.5} />
              </a>
            </div>
            
            <h3 className="text-white font-bold mb-4">Language</h3>
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg w-fit">
              <Globe size={16} />
              <select className="bg-transparent text-sm focus:outline-none cursor-pointer">
                <option value="uz">UZ - O'zbek</option>
                <option value="ru">RU - Русский</option>
                <option value="en">EN - English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {currentYear} FreelanceHub Uzbekistan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
