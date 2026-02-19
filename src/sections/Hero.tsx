import { ArrowRight, TrendingUp, Users, Briefcase } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-16 bg-white"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 bg-orange-100 border border-orange-200">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-600">
              #1 Career Consulting Platform
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Accelerate Your
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Career Growth
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Connect with top employers, discover your perfect role, and unlock 
            opportunities that match your skills and aspirations. Your next career 
            move starts here.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-4 text-lg font-semibold shadow-lg shadow-orange-500/30 transition-colors flex items-center gap-2"
              onClick={() => scrollToSection('#jobs')}
            >
              Explore Jobs
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              className="rounded-full px-8 py-4 text-lg font-semibold border-2 border-gray-300 hover:bg-orange-50 hover:border-orange-500 hover:text-orange-600 transition-colors"
              onClick={() => scrollToSection('#services')}
            >
              Our Services
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">10K+</div>
              <div className="text-sm text-gray-500">Active Jobs</div>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 mx-auto mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">50K+</div>
              <div className="text-sm text-gray-500">Candidates Placed</div>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">95%</div>
              <div className="text-sm text-gray-500">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
