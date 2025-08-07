import React from 'react';
import { MapPin, Calendar, DollarSign, Users } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'TechFlow AI',
    location: 'San Francisco, CA',
    salary: '$120k - $180k',
    type: 'Full-time',
    posted: '2 days ago',
    description: 'Join our AI-powered fintech startup building the future of automated trading.',
    tags: ['React', 'Node.js', 'Python', 'AWS'],
    logo: '🚀'
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'GreenTech Solutions',
    location: 'Remote',
    salary: '$90k - $140k',
    type: 'Full-time',
    posted: '1 day ago',
    description: 'Design sustainable solutions for climate change with our environmental startup.',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Research'],
    logo: '🌱'
  },
  {
    id: 3,
    title: 'Marketing Lead',
    company: 'HealthSync',
    location: 'New York, NY',
    salary: '$80k - $120k',
    type: 'Full-time',
    posted: '3 days ago',
    description: 'Scale our healthcare platform and drive user acquisition in the digital health space.',
    tags: ['Growth', 'Analytics', 'Content', 'SEO'],
    logo: '💊'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'DataVault',
    location: 'Austin, TX',
    salary: '$100k - $150k',
    type: 'Full-time',
    posted: '1 day ago',
    description: 'Build secure data infrastructure for enterprise clients at our cybersecurity startup.',
    tags: ['Docker', 'Kubernetes', 'AWS', 'Security'],
    logo: '🔒'
  }
];

const FeaturedJobs: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-purple-600">Opportunities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover exciting positions at innovative startups that are changing the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-100 hover:border-purple-200 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center text-2xl">
                    {job.logo}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-purple-600 font-medium">{job.company}</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {job.type}
                </span>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">{job.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors"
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
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{job.posted}</span>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-[1.02]">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-white text-purple-600 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all transform hover:scale-105">
            View All Jobs
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;