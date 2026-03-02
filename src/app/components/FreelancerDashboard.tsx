import { 
  Briefcase, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Bell, 
  Star,
  CheckCircle2,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';

interface FreelancerDashboardProps {
  onNavigate: (view: string) => void;
}

export function FreelancerDashboard({ onNavigate }: FreelancerDashboardProps) {
  const activeJobs = [
    {
      title: 'E-commerce Website Development',
      client: 'Tech Solutions LLC',
      progress: 65,
      deadline: '15 days left',
      amount: '5,000,000 UZS',
      status: 'in-progress',
    },
    {
      title: 'Mobile App UI Design',
      client: 'StartupHub UZ',
      progress: 40,
      deadline: '20 days left',
      amount: '3,500,000 UZS',
      status: 'in-progress',
    },
    {
      title: 'Brand Identity Package',
      client: 'Fashion Boutique',
      progress: 90,
      deadline: '5 days left',
      amount: '4,000,000 UZS',
      status: 'review',
    },
  ];

  const notifications = [
    { type: 'success', message: 'Payment received: 5,000,000 UZS' },
    { type: 'info', message: 'New message from Tech Solutions LLC' },
    { type: 'warning', message: 'Deadline approaching: Mobile App UI Design' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Freelancer Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, Aziza!</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell size={24} className="text-gray-600 cursor-pointer hover:text-blue-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  3
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Briefcase size={24} className="text-blue-600" />
              </div>
              <span className="text-sm text-green-600 font-medium">+2 this week</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Active Jobs</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign size={24} className="text-green-600" />
              </div>
              <span className="text-sm text-green-600 font-medium">+15%</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">12.5M</div>
            <div className="text-sm text-gray-600">Total Earnings (UZS)</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star size={24} className="text-yellow-600" />
              </div>
              <span className="text-sm text-gray-600">89 reviews</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">4.9</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} className="text-purple-600" />
              </div>
              <span className="text-sm text-green-600 font-medium">+5 this month</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">47</div>
            <div className="text-sm text-gray-600">Completed Projects</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Completion */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Completion</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Complete your profile</span>
                    <span className="text-sm font-medium text-blue-600">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center text-sm">
                    <CheckCircle2 size={16} className="text-green-500 mr-2" />
                    <span className="text-gray-600">Portfolio added</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle2 size={16} className="text-green-500 mr-2" />
                    <span className="text-gray-600">Skills verified</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <AlertCircle size={16} className="text-yellow-500 mr-2" />
                    <span className="text-gray-600">Add work samples</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle2 size={16} className="text-green-500 mr-2" />
                    <span className="text-gray-600">Profile photo uploaded</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Jobs */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Active Jobs</h2>
              <div className="space-y-4">
                {activeJobs.map((job, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-sm text-gray-600">{job.client}</p>
                      </div>
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                          job.status === 'in-progress'
                            ? 'bg-blue-50 text-blue-600'
                            : 'bg-yellow-50 text-yellow-600'
                        }`}
                      >
                        {job.status === 'in-progress' ? 'In Progress' : 'In Review'}
                      </span>
                    </div>
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{job.progress}%</span>
                      </div>
                      <Progress value={job.progress} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <Clock size={14} className="mr-1" />
                        {job.deadline}
                      </div>
                      <div className="font-bold text-gray-900">{job.amount}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Notifications</h2>
              <div className="space-y-3">
                {notifications.map((notif, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border ${
                      notif.type === 'success'
                        ? 'bg-green-50 border-green-200'
                        : notif.type === 'warning'
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <p className="text-sm text-gray-700">{notif.message}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Browse Jobs
                </Button>
                <Button variant="outline" className="w-full">
                  Update Profile
                </Button>
                <Button variant="outline" className="w-full">
                  Withdraw Earnings
                </Button>
              </div>
            </div>

            {/* Earnings Summary */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4">This Month</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm opacity-90 mb-1">Earnings</div>
                  <div className="text-2xl font-bold">3,500,000 UZS</div>
                </div>
                <div className="border-t border-blue-500 pt-3">
                  <div className="text-sm opacity-90 mb-1">Available Balance</div>
                  <div className="text-xl font-bold">2,800,000 UZS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
