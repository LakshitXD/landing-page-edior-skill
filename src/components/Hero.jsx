export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          Now in Public Beta
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-tight">
          Project management
          <br />
          <span className="text-indigo-600">that actually works</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          FlowBoard brings your team together with intuitive boards, real-time
          collaboration, and smart automation. Ship faster without the chaos.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-3.5 text-base font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            Get Started Free
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 text-base font-medium text-gray-700 bg-white rounded-xl hover:bg-gray-50 transition-all border border-gray-200">
            Watch Demo
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          No credit card required &middot; 14-day free trial &middot; Cancel anytime
        </p>

        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
          <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/50 border border-gray-200 overflow-hidden mx-auto max-w-5xl">
            <div className="bg-gray-100 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-block bg-white rounded-md px-4 py-1 text-xs text-gray-500">
                  app.flowboard.io
                </div>
              </div>
            </div>
            <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 min-h-[300px] flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
                {["To Do", "In Progress", "Done"].map((col) => (
                  <div key={col} className="bg-white/80 backdrop-blur rounded-lg p-3 shadow-sm">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">{col}</h3>
                    {[1, 2].map((i) => (
                      <div key={i} className="bg-white rounded-md p-2 mb-2 shadow-sm border border-gray-100">
                        <div className="h-2 bg-gray-200 rounded w-3/4 mb-1.5" />
                        <div className="h-2 bg-gray-100 rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
