import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { AuthModal } from '@/app/components/AuthModal';

interface HeaderProps {
  onNavigate: (view: string) => void;
  user?: { name: string; role: 'freelancer' | 'employer' } | null;
  onAuthenticate?: (u: { name: string; role: 'freelancer' | 'employer' }) => void;
  onLogout?: () => void;
}

export function Header({ onNavigate, user, onAuthenticate, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              UZ
            </div>
            <span>FreelanceHub</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('jobs');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                else onNavigate('home');
              }}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Jobs
            </button>
            <button onClick={() => onNavigate('freelancer')} className="text-gray-600 hover:text-blue-600 transition-colors">
              Freelancers
            </button>
            <button onClick={() => onNavigate('employer')} className="text-gray-600 hover:text-blue-600 transition-colors">
              Employers
            </button>
            <button onClick={() => {
                const el = document.getElementById('how');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                else onNavigate('home');
              }} className="text-gray-600 hover:text-blue-600 transition-colors">
              How it works
            </button>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-700">Hello, <span className="font-medium text-gray-900">{user.name}</span></div>
                <Button variant="ghost" onClick={() => onNavigate(user.role === 'freelancer' ? 'freelancer' : 'employer')}>Dashboard</Button>
                <Button variant="outline" onClick={onLogout}>Logout</Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <AuthModal triggerLabel="Log in" onAuthenticate={(u) => onAuthenticate?.(u)} />
                <AuthModal triggerLabel="Sign up" onAuthenticate={(u) => onAuthenticate?.(u)} />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-blue-600"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button onClick={() => onNavigate('home')} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50">
              Home
            </button>
            <button onClick={() => { const el = document.getElementById('jobs'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else onNavigate('home'); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50">
              Jobs
            </button>
            <button onClick={() => onNavigate('freelancer')} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50">
              Freelancers
            </button>
            <button onClick={() => onNavigate('employer')} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50">
              Employers
            </button>
            <div className="px-4 space-y-2">
              {user ? (
                <>
                  <Button variant="ghost" className="w-full" onClick={() => onNavigate(user.role === 'freelancer' ? 'freelancer' : 'employer')}>
                    Dashboard
                  </Button>
                  <Button variant="outline" className="w-full" onClick={onLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <AuthModal triggerLabel="Log in" onAuthenticate={(u) => onAuthenticate?.(u)} />
                  <AuthModal triggerLabel="Sign up" onAuthenticate={(u) => onAuthenticate?.(u)} />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
