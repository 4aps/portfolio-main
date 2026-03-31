import React from 'react';
import { Code2, Database, Cpu, Award } from 'lucide-react';
import { portfolioData } from '../data/mock';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Expert in React, Node.js, and MongoDB with production-grade applications"
    },
    {
      icon: Cpu,
      title: "System Programming",
      description: "Strong C++ skills with experience building version control systems"
    },
    {
      icon: Database,
      title: "ML/LLM Integration",
      description: "Experience with ML pipelines, TF-IDF, and LLM-based automation"
    },
    {
      icon: Award,
      title: "Problem Solver",
      description: "Strong fundamentals in DSA, system design, and software architecture"
    }
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">About </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Bio Section */}
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                {portfolioData.personal.bio}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <p className="text-gray-400"><span className="text-purple-400 font-semibold">Currently:</span> Developing Career-Pulse for Commercial Deployment</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="text-gray-400"><span className="text-blue-400 font-semibold">Education:</span> B.Tech CSE, IMS Engineering College (CGPA: 8.2)</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <p className="text-gray-400"><span className="text-pink-400 font-semibold">Focus:</span> Building scalable, performant systems</p>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-purple-900/20 to-purple-700/10 border border-purple-500/20 rounded-xl hover:border-purple-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">2 Months+</div>
                <div className="text-gray-400 text-sm">Experience</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-900/20 to-blue-700/10 border border-blue-500/20 rounded-xl hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">6+</div>
                <div className="text-gray-400 text-sm">Projects Built</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-pink-900/20 to-pink-700/10 border border-pink-500/20 rounded-xl hover:border-pink-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 mb-2">10+</div>
                <div className="text-gray-400 text-sm">Technologies</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-green-900/20 to-green-700/10 border border-green-500/20 rounded-xl hover:border-green-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-2">3</div>
                <div className="text-gray-400 text-sm">Certifications</div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.title}
                  className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;