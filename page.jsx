'use client';
export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-900 text-gray-200 font-sans">
      <style jsx global>{`
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative flex flex-col justify-center items-center text-center py-24 px-6 overflow-hidden bg-gradient-to-b from-gray-900 to-blue-950">
        <div className="absolute inset-0 z-0 opacity-10">
          {/* Subtle background pattern */}
          <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')]"></div>
        </div>
        <div className="z-10 relative max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white">JudiTech Insight</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-300">
            An AI-Powered Judicial Delay Predictor & Case Management Platform.
            Empowering courts, lawyers, and citizens with data-driven insights.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center items-center">
            <a href="/auth" className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition transform hover:scale-105 duration-300">
              Get Started
            </a>
            <a href="/about" className="w-full sm:w-auto px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-700 transition transform hover:scale-105 duration-300">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section - Updated for better contrast */}
      <section className="py-20 px-6 bg-white text-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Key Features
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-8 bg-gray-100 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-3 text-blue-700">AI Delay Prediction</h3>
              <p className="text-gray-600">
                Predict potential case delays using advanced AI models to optimize
                judicial efficiency.
              </p>
            </div>
            <div className="p-8 bg-gray-100 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-3 text-blue-700">Role-Based Dashboards</h3>
              <p className="text-gray-600">
                Personalized dashboards for Judges, Lawyers, Citizens, and Admins to track and
                manage cases effectively.
              </p>
            </div>
            <div className="p-8 bg-gray-100 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-3 text-blue-700">Transparency & Insights</h3>
              <p className="text-gray-600">
                Improve judicial transparency with real-time analytics, case timelines, and
                automated reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Secure Access Section - Enhanced styling */}
      <section className="py-16 px-6 bg-gray-900 text-gray-200">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">🔒 Secure Access</h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Choose your secure login based on your role. Our system ensures proper authentication and authorization for every user.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <a href="/auth" className="p-8 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-blue-900 transition-colors duration-300 w-full text-left transform hover:scale-105">
              <h3 className="text-xl font-semibold text-blue-400">Government Login</h3>
              <p className="mt-2 text-gray-400">Access government-specific dashboards and insights.</p>
            </a>
            <a href="/auth" className="p-8 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-blue-900 transition-colors duration-300 w-full text-left transform hover:scale-105">
              <h3 className="text-xl font-semibold text-blue-400">Judicial Login</h3>
              <p className="mt-2 text-gray-400">Secure portal for judges and court officials.</p>
            </a>
            <a href="/auth" className="p-8 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-blue-900 transition-colors duration-300 w-full text-left transform hover:scale-105">
              <h3 className="text-xl font-semibold text-blue-400">General Login</h3>
              <p className="mt-2 text-gray-400">For citizens, lawyers, and general public access.</p>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-800 py-16 px-6 text-gray-300">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Why JudiTech Insight?</h2>
          <p className="text-lg leading-relaxed">
            Backlogs and delays in courts affect millions. JudiTech Insight uses AI,
            data science, and modern technology to provide actionable predictions,
            helping courts improve efficiency and citizens access justice faster.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-950 shadow-inner py-6 px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 rounded-t-xl mt-auto border-t border-gray-800">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
            <span className="text-lg font-bold text-gray-300">JudiTech Insight</span>
          </div>
          <p>© {new Date().getFullYear()} JudiTech Insight. All rights reserved.</p>
        </div>
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4 text-center md:text-right">
          <a href="#" className="hover:text-blue-400 transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400 transition-colors duration-200">Terms of Service</a>
          <a href="#" className="hover:text-blue-400 transition-colors duration-200">Security</a>
        </div>
      </footer>
    </main>
  );
}
