import React, { useState } from 'react';
import { Code2, Zap, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/mock';

const SkillsShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const categories = [
    { id: 'all', name: 'All', gradient: 'from-purple-600 to-blue-600' },
    { id: 'languages', name: 'Languages', gradient: 'from-purple-500 to-pink-500', icon: Code2 },
    { id: 'backend', name: 'Backend', gradient: 'from-violet-500 to-purple-500', icon: Zap },
    { id: 'databases', name: 'Databases', gradient: 'from-pink-500 to-rose-500', icon: TrendingUp },
    { id: 'cloud', name: 'Cloud', gradient: 'from-cyan-500 to-blue-500', icon: Code2 },
    { id: 'concepts', name: 'Concepts', gradient: 'from-blue-500 to-indigo-500', icon: Zap },
    { id: 'devTools', name: 'Dev Tools', gradient: 'from-emerald-500 to-teal-500', icon: TrendingUp }
  ];

  const getSkillsToDisplay = () => {
    if (selectedCategory === 'all') {
      return Object.entries(portfolioData.skills).flatMap(([category, skills]) =>
        skills.map(skill => ({ ...skill, category }))
      );
    }
    return portfolioData.skills[selectedCategory]?.map(skill => ({ ...skill, category: selectedCategory })) || [];
  };

  const getCategoryGradient = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat?.gradient || 'from-purple-500 to-blue-500';
  };

  const skills = getSkillsToDisplay();

  return (
    <section id="skills" className="min-h-screen py-20 bg-[#0a0a0a] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <p className="text-purple-400 text-sm font-mono mb-2 uppercase tracking-wider">Skills & Technologies</p>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">My Tech </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Arsenal</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A curated collection of technologies I've mastered through real-world projects
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 overflow-hidden ${
                    selectedCategory === category.id
                      ? 'text-white scale-105'
                      : 'text-gray-400 hover:text-white border border-gray-700 hover:border-gray-600'
                  }`}
                >
                  {selectedCategory === category.id && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-100`}></div>
                  )}
                  <span className="relative flex items-center gap-2">
                    {Icon && <Icon className="w-4 h-4" />}
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <div
                key={`${skill.category}-${skill.name}-${index}`}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="group relative bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden"
                style={{
                  animationDelay: `${index * 50}ms`
                }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryGradient(skill.category)} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Glassmorphism effect */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Skill Name */}
                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                    {skill.name}
                  </h3>

                  {/* Proficiency Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 group-hover:text-gray-300">Proficiency</span>
                      <span className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${getCategoryGradient(skill.category)}`}>
                        {skill.proficiency}%
                      </span>
                    </div>
                    
                    {/* Animated Progress Bar */}
                    <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getCategoryGradient(skill.category)} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: hoveredSkill === skill.name ? `${skill.proficiency}%` : '0%'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Particles effect on hover */}
                  {hoveredSkill === skill.name && (
                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={`particle-${skill.name}-${i}`}
                          className={`absolute w-1 h-1 bg-gradient-to-r ${getCategoryGradient(skill.category)} rounded-full animate-ping`}
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 200}ms`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${getCategoryGradient(skill.category)} opacity-20 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500`}></div>
              </div>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-900/20 to-purple-700/10 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                {portfolioData.skills.languages.length}
              </div>
              <div className="text-gray-400">Programming Languages</div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/20 to-blue-700/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
                {portfolioData.skills.backend.length + portfolioData.skills.databases.length}
              </div>
              <div className="text-gray-400">Backend Technologies</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-700/10 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 mb-2">
                {portfolioData.skills.devTools.length}
              </div>
              <div className="text-gray-400">Development Tools</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsShowcase;