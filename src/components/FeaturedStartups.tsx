import React from 'react';
import { TrendingUp, Users, Award, ExternalLink } from 'lucide-react';

const startups = [
  {
    id: 1,
    name: 'TechFlow AI',
    description: 'AI-powered fintech platform revolutionizing automated trading',
    industry: 'Fintech',
    stage: 'Series A',
    employees: '50-100',
    funding: '$15M',
    logo: '🚀',
    openPositions: 8,
    tags: ['AI/ML', 'Fintech', 'Trading']
  },
  {
    id: 2,
    name: 'GreenTech Solutions',
    description: 'Sustainable technology solutions for climate change mitigation',
    industry: 'CleanTech',
    stage: 'Seed',
    employees: '20-50',
    funding: '$5M',
    logo: '🌱',
    openPositions: 5,
    tags: ['Sustainability', 'IoT', 'Climate']
  },
  {
    id: 3,
    name: 'HealthSync',
    description: 'Digital health platform connecting patients with care providers',
    industry: 'Healthcare',
    stage: 'Series B',
    employees: '100-200',
    funding: '$25M',
    logo: '💊',
    openPositions: 12,
    tags: ['Healthcare', 'Digital Health', 'Mobile']
  },
  {
    id: 4,
    name: 'DataVault',
    description: 'Cybersecurity startup providing enterprise data protection',
    industry: 'Cybersecurity',
    stage: 'Series A',
    employees: '30-75',
    funding: '$10M',
    logo: '🔒',
    openPositions: 6,
    tags: ['Security', 'Enterprise', 'Cloud']
  }
];

const FeaturedStartups: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-purple-600">Startups</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover innovative companies that are building the future and actively hiring
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {startups.map((startup) => (
            <div
              key={startup.id}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-200 hover:border-purple-200 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center text-3xl">
                    {startup.logo}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {startup.name}
                    </h3>
                    <p className="text-purple-600 font-medium">{startup.industry}</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-purple-500 transition-colors" />
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed text-lg">{startup.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {startup.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl border border-gray-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-600">Stage</span>
                  </div>
                  <span className="text-lg font-semibold text-gray-900">{startup.stage}</span>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-gray-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-600">Team Size</span>
                  </div>
                  <span className="text-lg font-semibold text-gray-900">{startup.employees}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-600">Funding: </span>
                  <span className="font-semibold text-gray-900">{startup.funding}</span>
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {startup.openPositions} Open Positions
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-[1.02]">
                View Company Profile
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-white text-purple-600 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all transform hover:scale-105">
            Explore All Startups
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;