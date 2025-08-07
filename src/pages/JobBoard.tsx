import React, { useState } from 'react';
import { Search, Filter, MapPin, DollarSign, Clock, Bookmark } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'TechFlow AI',
    location: 'San Francisco, CA',
    salary: '$120k - $180k',
    type: 'Full-time',
    posted: '2 days ago',
    description: 'Join our AI-powered fintech startup building the future of automated trading. Work with cutting-edge technologies and a world-class team.',
    tags: ['React', 'Node.js', 'Python', 'AWS'],
    logo: '🚀',
    remote: false
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'GreenTech Solutions',
    location: 'Remote',
    salary: '$90k - $140k',
    type: 'Full-time',
    posted: '1 day ago',
    description: 'Design sustainable solutions for climate change with our environmental startup. Create user experiences that make a positive impact.',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Research'],
    logo: '🌱',
    remote: true
  },
  {
    id: 3,
    title: 'Marketing Lead',
    company: 'HealthSync',
    location: 'New York, NY',
    salary: '$80k - $120k',
    type: 'Full-time',
    posted: '3 days ago',
    description: 'Scale our healthcare platform and drive user acquisition in the digital health space. Lead marketing strategy and execution.',
    tags: ['Growth', 'Analytics', 'Content', 'SEO'],
    logo: '💊',
    remote: false
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'DataVault',
    location: 'Austin, TX',
    salary: '$100k - $150k',
    type: 'Full-time',
    posted: '1 day ago',
    description: 'Build secure data infrastructure for enterprise clients at our cybersecurity startup. Ensure scalability and security.',
    tags: ['Docker', 'Kubernetes', 'AWS', 'Security'],
    logo: '🔒',
    remote: false
  },
  {
    id: 5,
    title: 'Frontend Developer',
    company: 'EduTech Pro',
    location: 'Remote',
    salary: '$85k - $125k',
    type: 'Full-time',
    posted: '4 days ago',
    description: 'Create engaging educational experiences for students worldwide. Build interactive and accessible learning platforms.',
    tags: ['React', 'TypeScript', 'CSS', 'Accessibility'],
    logo: '📚',
    remote: true
  },
  {
    id: 6,
    title: 'Data Scientist',
    company: 'RetailAI',
    location: 'Seattle, WA',
    salary: '$130k - $190k',
    type: 'Full-time',
    posted: '2 days ago',
    description: 'Transform retail with machine learning and predictive analytics. Work on recommendation systems and customer behavior analysis.',
    tags: ['Python', 'ML', 'SQL', 'TensorFlow'],
    logo: '🛒',
    remote: false
  }
];

const JobBoard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLocation = !selectedLocation || 
                           job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
                           (selectedLocation === 'remote' && job.remote);
    
    const matchesType = !selectedType || job.type === selectedType;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Your Dream Job at a <span className="text-purple-600">Startup</span>
          </h1>
          <p className="text-xl text-gray-600">
            Discover {jobs.length} exciting opportunities at innovative companies
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            >
              <option value="">All Locations</option>
              <option value="remote">Remote</option>
              <option value="san francisco">San Francisco</option>
              <option value="new york">New York</option>
              <option value="austin">Austin</option>
              <option value="seattle">Seattle</option>
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            >
              <option value="">Job Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border border-gray-100 hover:border-purple-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center text-2xl">
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 hover:text-purple-600 transition-colors cursor-pointer">
                          {job.title}
                        </h3>
                        <p className="text-purple-600 font-medium">{job.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Bookmark className="h-5 w-5 text-gray-400" />
                      </button>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{job.posted}</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-[1.02]">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Alerts</h3>
              <p className="text-gray-600 mb-4">Get notified when new jobs match your preferences</p>
              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all">
                Set Up Alerts
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Popular Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Machine Learning', 'UI/UX', 'DevOps'].map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium cursor-pointer hover:bg-purple-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-semibold mb-4">Need Help?</h3>
              <p className="mb-4 opacity-90">Get personalized career advice and interview tips</p>
              <button className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all">
                Contact Career Coach
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobBoard;