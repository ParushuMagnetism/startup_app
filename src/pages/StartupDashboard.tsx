import React, { useState } from 'react';
import { Plus, Users, Eye, MessageSquare, TrendingUp, Calendar, Edit, Trash2 } from 'lucide-react';

const StartupDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'candidates' | 'analytics'>('overview');

  const jobListings = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      applications: 24,
      views: 156,
      status: 'active',
      posted: '5 days ago'
    },
    {
      id: 2,
      title: 'Product Designer',
      applications: 18,
      views: 89,
      status: 'active',
      posted: '3 days ago'
    },
    {
      id: 3,
      title: 'Marketing Manager',
      applications: 31,
      views: 203,
      status: 'draft',
      posted: '1 day ago'
    }
  ];

  const recentCandidates = [
    {
      id: 1,
      name: 'Sarah Chen',
      position: 'Senior Full Stack Developer',
      experience: '5 years',
      skills: ['React', 'Node.js', 'Python'],
      status: 'interview',
      avatar: '👩‍💻'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      position: 'Product Designer',
      experience: '4 years',
      skills: ['Figma', 'UI/UX', 'Prototyping'],
      status: 'review',
      avatar: '👨‍🎨'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      position: 'Marketing Manager',
      experience: '6 years',
      skills: ['Growth', 'Analytics', 'Content'],
      status: 'new',
      avatar: '👩‍💼'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Startup Dashboard</h1>
          <p className="text-xl text-gray-600">Manage your hiring process and find great talent</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'jobs', label: 'Job Listings', icon: Users },
                { id: 'candidates', label: 'Candidates', icon: Users },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp }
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
                      <h3 className="text-lg font-semibold">Active Jobs</h3>
                      <Users className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">8</p>
                    <p className="text-sm opacity-80">+2 this month</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Applications</h3>
                      <MessageSquare className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">127</p>
                    <p className="text-sm opacity-80">+15% this week</p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Profile Views</h3>
                      <Eye className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">1,234</p>
                    <p className="text-sm opacity-80">+8% this month</p>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Interviews</h3>
                      <Calendar className="h-8 w-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">12</p>
                    <p className="text-sm opacity-80">This week</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Recent Job Listings</h2>
                      <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center space-x-2">
                        <Plus className="h-4 w-4" />
                        <span>Post Job</span>
                      </button>
                    </div>
                    <div className="space-y-4">
                      {jobListings.slice(0, 3).map((job) => (
                        <div key={job.id} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-gray-900">{job.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              job.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {job.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{job.applications} applications</span>
                            <span>{job.views} views</span>
                            <span>Posted {job.posted}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Recent Candidates</h2>
                      <button className="text-purple-600 hover:text-purple-700 font-medium">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4">
                      {recentCandidates.map((candidate) => (
                        <div key={candidate.id} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{candidate.avatar}</span>
                              <div>
                                <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                                <p className="text-sm text-gray-600">{candidate.position}</p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              candidate.status === 'interview' 
                                ? 'bg-purple-100 text-purple-800'
                                : candidate.status === 'review'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {candidate.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {candidate.skills.map((skill) => (
                              <span key={skill} className="bg-white px-2 py-1 rounded text-sm text-gray-700">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Job Listings</h2>
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center space-x-2">
                    <Plus className="h-5 w-5" />
                    <span>Post New Job</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {jobListings.map((job) => (
                    <div key={job.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{job.applications} applications</span>
                            <span>{job.views} views</span>
                            <span>Posted {job.posted}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            job.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {job.status}
                          </span>
                          <button className="p-2 hover:bg-white rounded-lg transition-colors">
                            <Edit className="h-5 w-5 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-white rounded-lg transition-colors">
                            <Trash2 className="h-5 w-5 text-red-500" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white rounded-lg p-3">
                          <p className="text-2xl font-bold text-purple-600">{job.applications}</p>
                          <p className="text-sm text-gray-600">Applications</p>
                        </div>
                        <div className="bg-white rounded-lg p-3">
                          <p className="text-2xl font-bold text-blue-600">{job.views}</p>
                          <p className="text-sm text-gray-600">Views</p>
                        </div>
                        <div className="bg-white rounded-lg p-3">
                          <p className="text-2xl font-bold text-green-600">8</p>
                          <p className="text-sm text-gray-600">Interviews</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'candidates' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Candidates</h2>
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all">
                    Search Talent
                  </button>
                </div>

                <div className="space-y-6">
                  {recentCandidates.map((candidate) => (
                    <div key={candidate.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl">{candidate.avatar}</span>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{candidate.name}</h3>
                            <p className="text-gray-600">{candidate.position} • {candidate.experience} experience</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-2 rounded-full font-medium ${
                            candidate.status === 'interview' 
                              ? 'bg-purple-100 text-purple-800'
                              : candidate.status === 'review'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {candidate.status}
                          </span>
                          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium border border-purple-200 hover:bg-purple-50 transition-colors">
                            View Profile
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {candidate.skills.map((skill) => (
                          <span key={skill} className="bg-white px-3 py-1 rounded-lg text-gray-700 font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                          Schedule Interview
                        </button>
                        <button className="text-gray-600 hover:text-gray-800 transition-colors">
                          Send Message
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Hiring Analytics</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Rate</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-green-600">12.5%</span>
                      <TrendingUp className="h-8 w-8 text-green-500" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">+2.1% from last month</p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Time to Hire</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-blue-600">18</span>
                      <Calendar className="h-8 w-8 text-blue-500" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">days average</p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Rate</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-purple-600">65%</span>
                      <Users className="h-8 w-8 text-purple-500" />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">+5% from last month</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Jobs</h3>
                  <div className="space-y-4">
                    {jobListings.map((job, index) => (
                      <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                          <span className="font-semibold text-gray-900">{job.title}</span>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <span>{job.applications} applications</span>
                          <span>{job.views} views</span>
                          <span className="text-green-600 font-medium">
                            {((job.applications / job.views) * 100).toFixed(1)}% conversion
                          </span>
                        </div>
                      </div>
                    ))}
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

export default StartupDashboard;