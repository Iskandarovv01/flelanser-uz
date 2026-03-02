import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { HowItWorks } from '@/app/components/HowItWorks';
import { Categories } from '@/app/components/Categories';
import { FeaturedFreelancers } from '@/app/components/FeaturedFreelancers';
import { JobListings } from '@/app/components/JobListings';
import { Footer } from '@/app/components/Footer';
import { FreelancerDashboard } from '@/app/components/FreelancerDashboard';
import { EmployerDashboard } from '@/app/components/EmployerDashboard';

type ViewType = 'home' | 'freelancer' | 'employer';

type User = {
  name: string;
  role: 'freelancer' | 'employer';
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [user, setUser] = useState<User | null>(null);

  const handleNavigate = (view: string) => {
    setCurrentView(view as ViewType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuth = (u: User) => {
    setUser(u);
    // when user logs in, navigate to their dashboard
    setCurrentView(u.role === 'freelancer' ? 'freelancer' : 'employer');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };


  if (currentView === 'freelancer') {
    return (
      <>
        <Header user={user} onAuthenticate={handleAuth} onLogout={handleLogout} onNavigate={handleNavigate} />
        <FreelancerDashboard onNavigate={handleNavigate} />
      </>
    );
  }

  if (currentView === 'employer') {
    return (
      <>
        <Header user={user} onAuthenticate={handleAuth} onLogout={handleLogout} onNavigate={handleNavigate} />
        <EmployerDashboard onNavigate={handleNavigate} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header user={user} onAuthenticate={handleAuth} onLogout={handleLogout} onNavigate={handleNavigate} />
      <Hero onNavigate={handleNavigate} />
      <HowItWorks />
      <Categories />
      <FeaturedFreelancers />
      <JobListings />
      <Footer />
    </div>
  );
}
