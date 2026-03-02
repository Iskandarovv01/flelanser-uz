import { 
  Briefcase, 
  Users, 
  CheckCircle, 
  Clock, 
  DollarSign,
  TrendingUp,
  Bell,
  Plus,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface EmployerDashboardProps {
  onNavigate: (view: string) => void;
}

export function EmployerDashboard({ onNavigate }: EmployerDashboardProps) {
  const postedJobs = [
    {
      title: 'E-commerce Website Development',
      status: 'active',
      proposals: 12,
      budget: '5,000,000 - 8,000,000 UZS',
      postedDate: '5 days ago',
      hired: 1,
    },
    {
      title: 'Mobile App UI/UX Design',
      status: 'active',
      proposals: 8,
      budget: '4,000,000 - 6,000,000 UZS',
      postedDate: '3 days ago',
      hired: 0,
    },
    {
      title: 'Brand Identity Design',
      status: 'completed',
      proposals: 15,
      budget: '3,000,000 - 5,000,000 UZS',
      postedDate: '30 days ago',
      hired: 1,
    },
  ];

  const hiredFreelancers = [
    {
      name: 'Aziza Karimova',
      project: 'E-commerce Website Development',
      progress: 65,
      status: 'in-progress',
      avatar: '👩‍💻',
      rating: 4.9,
    },
    {
      name: 'Timur Abdullayev',
      project: 'Brand Identity Design',
      progress: 100,
      status: 'completed',
      avatar: '👨‍🎨',
      rating: 5.0,
    },
  ];

  const payments = [
    {
      to: 'Aziza Karimova',
      amount: '2,500,000 UZS',
      status: 'completed',
      date: 'Jan 15, 2026',
      project: 'E-commerce Website',
    },
    {
      to: 'Timur Abdullayev',
      amount: '4,000,000 UZS',
      status: 'completed',
      date: 'Jan 12, 2026',
      project: 'Brand Identity Design',
    },
    {
      to: 'Dilnoza Rashidova',
      amount: '1,500,000 UZS',
      status: 'pending',
      date: 'Jan 18, 2026',
      project: 'Content Writing',
    },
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
              <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your projects and team</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus size={20} className="mr-2" />
                Post New Job
              </Button>
              <div className="relative">
                <Bell size={24} className="text-gray-600 cursor-pointer hover:text-blue-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  5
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
              <span className="text-sm text-blue-600 font-medium">2 active</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-sm text-gray-600">Posted Jobs</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-purple-600" />
              </div>
              <span className="text-sm text-green-600 font-medium">+1 today</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">35</div>
            <div className="text-sm text-gray-600">Total Proposals</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle size={24} className="text-green-600" />
              </div>
              <span className="text-sm text-gray-600">1 completed</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">2</div>
            <div className="text-sm text-gray-600">Hired Freelancers</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <DollarSign size={24} className="text-yellow-600" />
              </div>
              <span className="text-sm text-gray-600">this month</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">8M</div>
            <div className="text-sm text-gray-600">Total Spent (UZS)</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Posted Jobs */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Posted Jobs</h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {postedJobs.map((job, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-sm text-gray-600">{job.postedDate}</p>
                      </div>
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                          job.status === 'active'
                            ? 'bg-green-50 text-green-600'
                            : 'bg-gray-50 text-gray-600'
                        }`}
                      >
                        {job.status === 'active' ? 'Active' : 'Completed'}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 mb-1">Proposals</div>
                        <div className="font-bold text-gray-900">{job.proposals}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Hired</div>
                        <div className="font-bold text-gray-900">{job.hired}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Budget</div>
                        <div className="font-bold text-gray-900 text-xs">{job.budget}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hired Freelancers */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Hired Freelancers</h2>
              <div className="space-y-4">
                {hiredFreelancers.map((freelancer, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-2xl">
                        {freelancer.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{freelancer.name}</h3>
                        <p className="text-sm text-gray-600">{freelancer.project}</p>
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="text-yellow-500 mr-1" />
                        <span className="text-sm font-medium">{freelancer.rating}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span
                          className={`font-medium ${
                            freelancer.status === 'completed'
                              ? 'text-green-600'
                              : 'text-blue-600'
                          }`}
                        >
                          {freelancer.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            freelancer.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'
                          }`}
                          style={{ width: `${freelancer.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Status */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Payments</h2>
              <div className="space-y-3">
                {payments.map((payment, index) => (
                  <div
                    key={index}
                    className="p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">{payment.to}</span>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          payment.status === 'completed'
                            ? 'bg-green-50 text-green-600'
                            : 'bg-yellow-50 text-yellow-600'
                        }`}
                      >
                        {payment.status === 'completed' ? 'Paid' : 'Pending'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-1">{payment.project}</div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{payment.date}</span>
                      <span className="font-bold text-gray-900">{payment.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Project Stats</h3>
                <TrendingUp size={24} />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Success Rate</span>
                  <span className="text-xl font-bold">96%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Avg. Completion</span>
                  <span className="text-xl font-bold">21 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Satisfaction</span>
                  <span className="text-xl font-bold">4.8/5.0</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Post New Job
                </Button>
                <Button variant="outline" className="w-full">
                  Browse Freelancers
                </Button>
                <Button variant="outline" className="w-full">
                  View Proposals
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
