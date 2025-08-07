import React, { useState } from 'react';
import { Search, BookmarkIcon, MessageSquare, TrendingUp, Calendar, MapPin, DollarSign, Edit, Eye } from 'lucide-react';

const CandidateDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'saved' | 'profile'>('overview');

  const applications = [
    {
      id: 1,
      jobTitle: 'Senior Full Stack Developer',
      company: 'TechFlow AI',
      appliedDate: '3 days ago',
      status: 'interview',
      location: 'San Francisco, CA',
      salary: '$120k - $180k',
      logo: '🚀'
    },
    {
      id: 2,
      jobTitle: 'Product Designer',
      company: 'GreenTech Solutions',
      appliedDate: '1 week ago',
      status: 'review',
      location: 'Remote',
      salary: '$90k - $140k',
      logo: '🌱'
    },
    {
      id: 3,
      jobTitle: 'Frontend Developer',
      company: 'EduTech Pro',
      appliedDate: '2 weeks ago',
      status: 'rejected',
      location: 'Remote',
      salary: '$85k - $125k',
      logo: '📚'
    }
  ];

  const savedJobs = [
    {
      id: 1,
      title: 'DevOps Engineer',
      company: 'DataVault',
      location: 'Austin, TX',
      salary: '$100k - $150k',
      posted: '2 days ago',
      logo: '🔒'
    },
    {
      id: 2,
      title: 'Data Scientist',
      company: 'RetailAI',
      location: 'Seattle, WA',
      salary: '$130k - $190k',
      posted: '1 day ago',
      logo: '🛒'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'interview':
        return 'bg-purple-100 text-purple-800';
      case 'review':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Dashboard</h1>
          <p className="text-xl text-gray-600">Track your applications and find your next opportunity</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'applications', label: 'Applications', icon: MessageSquare },
                { id: 'saved', label: 'Saved Jobs', icon: BookmarkIcon },
                { id: 'profile', label: 'Profile', icon: Edit }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                    activeTab === id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Applications</h3>
                      <MessageSquare className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">12</p>
                    <p className="text-sm opacity-80">This month</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Interviews</h3>
                      <Calendar className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm opacity-80">Scheduled</p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Profile Views</h3>
                      <Eye className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">45</p>
                    <p className="text-sm opacity-80">This week</p>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Saved Jobs</h3>
                      <BookmarkIcon className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">8</p>
                    <p className="text-sm opacity-80">To apply</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Recent Applications</h2>
                      <button className="text-purple-600 hover:text-purple-700 font-medium">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4">
                      {applications.slice(0, 3).map((app) => (
                        <div key={app.id} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{app.logo}</span>
                              <div>
                                <h3 className="font-semibold text-gray-900">{app.jobTitle}</h3>
                                <p className="text-sm text-gray-600">{app.company}</p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                              {app.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>Applied {app.appliedDate}</span>
                            <span>{app.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Recommended Jobs</h2>
                      <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center space-x-2">
                        <Search className="h-4 w-4" />
                        <span>Browse Jobs</span>
                      </button>
                    </div>
                    <div className="space-y-4">
                      {savedJobs.map((job) => (
                        <div key={job.id} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{job.logo}</span>
                              <div>
                                <h3 className="font-semibold text-gray-900">{job.title}</h3>
                                <p className="text-sm text-gray-600">{job.company}</p>
                              </div>
                            </div>
                            <button className="p-2 hover:bg-white rounded-lg transition-colors">
                              <BookmarkIcon className="h-5 w-5 text-gray-400" />
                            </button>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{job.location}</span>
                            <span>{job.salary}</span>
                            <span>{job.posted}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Job Applications</h2>
                  <div className="flex items-center space-x-4">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none">
                      <option value="">All Status</option>
                      <option value="interview">Interview</option>
                      <option value="review">Under Review</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  {applications.map((app) => (
                    <div key={app.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl">{app.logo}</span>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{app.jobTitle}</h3>
                            <p className="text-gray-600">{app.company}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(app.status)}`}>
                            {app.status}
                          </span>
                          <button className="text-purple-600 hover:text-purple-700 font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{app.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4" />
                          <span>{app.salary}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Applied {app.appliedDate}</span>
                        </div>
                      </div>
                      
                      {app.status === 'interview' && (
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                          <p className="text-purple-800 font-medium mb-2">Next Interview Scheduled</p>
                          <p className="text-purple-700 text-sm">Tomorrow at 2:00 PM - Technical Round</p>
                          <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                            Join Interview
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Saved Jobs</h2>
                  <p className="text-gray-600">{savedJobs.length} jobs saved</p>
                </div>

                <div className="space-y-6">
                  {savedJobs.map((job) => (
                    <div key={job.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl">{job.logo}</span>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                            <p className="text-gray-600">{job.company}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button className="p-2 hover:bg-white rounded-lg transition-colors">
                            <BookmarkIcon className="h-5 w-5 text-purple-600 fill-purple-600" />
                          </button>
                          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                            Apply Now
                          </button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4" />
                          <span>{job.salary}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Posted {job.posted}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Profile Settings</h2>
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                    Edit Profile
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                          <input
                            type="text"
                            value="John Doe"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            value="john@example.com"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                          <input
                            type="tel"
                            value="+1 (555) 123-4567"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                          <input
                            type="text"
                            value="San Francisco, CA"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Summary</h3>
                      <textarea
                        rows={4}
                        value="Experienced full-stack developer with 5+ years of experience building scalable web applications. Passionate about modern technologies and creating exceptional user experiences."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Completion</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Basic Info</span>
                          <span className="text-green-600 font-medium">Complete</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Work Experience</span>
                          <span className="text-green-600 font-medium">Complete</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Skills</span>
                          <span className="text-yellow-600 font-medium">Partial</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Portfolio</span>
                          <span className="text-red-600 font-medium">Missing</span>
                        </div>
                      </div>
                      <div className="mt-4 bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">75% Complete</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl p-6 text-white">
                      <h3 className="text-lg font-semibold mb-4">Boost Your Profile</h3>
                      <p className="text-sm opacity-90 mb-4">Complete your profile to get 3x more job matches</p>
                      <button className="w-full bg-white text-purple-600 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                        Complete Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;