import React from 'react';
import MarketplacePage from "./MarketplacePage";
import { ArrowRight, Zap, Trophy, Brain, Github, Twitter, Linkedin } from 'lucide-react';
interface HomePageProps {
  onStartJourney?: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartJourney }) => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Guidance',
      description: 'Get personalized workout and nutrition advice from our advanced AI trained on real fitness data.'
    },
    {
      icon: Trophy,
      title: 'NFT Rewards',
      description: 'Earn unique NFT badges for achieving milestones and maintaining consistent progress.'
    },
    {
      icon: Zap,
      title: 'Gamified Experience',
      description: 'Track progress, unlock achievements, and stay motivated with our engaging gamification system.'
    }
  ];

  const developers = [
    {
      name: 'Harsha Varthan K S',
      role: 'Full Stack Developer',
      bio: 'Passionate about AI and blockchain technology',
      avatar: '',
      social: {
        github: 'https://github.com/harshavarthan', // Added GitHub link
        twitter: 'https://twitter.com/harshavarthan', // Added Twitter link
        linkedin: 'https://www.linkedin.com/in/harshavarthan' // Added LinkedIn link
      }
    },
    {
      name: 'Dharshan Kumar K',
      role: 'AI/ML Engineer',
      bio: 'Fitness enthusiast building the future of AI coaching',
      avatar: '',
      social: {
        github: 'https://github.com/dharshankumar', // Added GitHub link
        twitter: 'https://twitter.com/dharshankumar', // Added Twitter link
        linkedin: 'https://www.linkedin.com/in/dharshankumar' // Added LinkedIn link
      }
    },
    {
      name: 'Shiva Sanjay N D',
      role: 'Full Stack Developer',
      bio: 'Passionate about AI and blockchain technology',
      avatar: '',
      social: {
        github: 'https://github.com/shivasanjay', // Added GitHub link
        twitter: 'https://twitter.com/shivasanjay', // Added Twitter link
        linkedin: 'https://www.linkedin.com/in/shivasanjay' // Added LinkedIn link
      }
    },
    {
      name: 'Santhosh S',
      role: 'AI/ML Engineer',
      bio: 'Fitness enthusiast building the future of AI coaching',
      avatar: 'https://images.unsplash.com/photo-1603415526960-9bd7c12380a4?q=80&w=2940&auto=format&fit=crop', // Placeholder image
      social: {
        github: 'https://github.com/santhoshs', // Added GitHub link
        twitter: 'https://twitter.com/santhoshs', // Added Twitter link
        linkedin: 'https://www.linkedin.com/in/santhoshs' // Added LinkedIn link
      }
    }
  ];

  return (
    <div className="min-h-screen">
      
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-black">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                FIT-LEE
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing fitness with AI-driven guidance, gamified progress tracking, and NFT rewards.
              Your legendary fitness journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <button
  onClick={onStartJourney}
  className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold transition-all duration-300 hover:from-cyan-400 hover:to-purple-500 hover:scale-105 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
>
  <span className="flex items-center space-x-2">
    <span>Head to the market</span>
    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
  </span>
</button>
            </div>
          </div>
        </div>
        
        <div className="absolute top-20 left-10 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </section>

      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Revolutionary Features
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Combining cutting-edge AI technology with blockchain rewards to create the ultimate fitness experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group p-8 bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-all duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black/50 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Our Vision
              </span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                FIT-LEE represents the future of fitness technology. We're building an open-source platform that 
                democratizes access to personalized fitness guidance while rewarding dedication through blockchain technology.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                Our AI-powered ecosystem learns from real fitness data to provide authentic, effective guidance. 
                Combined with our NFT reward system, we're creating a sustainable motivation framework that 
                turns fitness achievements into valuable digital assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Meet the Creators
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              The passionate team behind FIT-LEE's revolutionary platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {developers.map((dev, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/50"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-purple-400">{dev.name}</h3>
                    <p className="text-gray-400">{dev.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">{dev.bio}</p>
                <div className="flex space-x-4">
                  {/* GitHub link is now functional */}
                  <a
                    href={dev.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-700/50 rounded-lg hover:bg-purple-500/20 transition-colors"
                  >
                    <Github className="w-5 h-5 text-gray-400 hover:text-purple-400" />
                  </a>
                  {/* Twitter link is now functional */}
                  <a
                    href={dev.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-700/50 rounded-lg hover:bg-purple-500/20 transition-colors"
                  >
                    <Twitter className="w-5 h-5 text-gray-400 hover:text-purple-400" />
                  </a>
                  {/* LinkedIn link is now functional */}
                  <a
                    href={dev.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-700/50 rounded-lg hover:bg-purple-500/20 transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-gray-400 hover:text-purple-400" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Transform Your Fitness Journey?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the revolution and start earning NFT rewards for your dedication today.
          </p>
          
        </div>
      </section>
    </div>
  );
};

export default HomePage;
