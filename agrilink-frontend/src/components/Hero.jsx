export default function Hero() {
  return (
    <div className="relative overflow-hidden">

      {/* 🌊 Gradient Wave Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <svg viewBox="0 0 1440 320" className="w-full h-full">
          <path
            fill="url(#grad1)"
            d="M0,160L80,165C160,171,320,181,480,192C640,203,800,213,960,224C1120,235,1280,245,1360,250L1440,256V0H0Z"
          />
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#a3e635" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="w-full flex flex-col md:flex-row items-center px-10 py-20">

        {/* Left Text */}
        <div className="flex-1 animate-slideUp">
          <h1 className="text-6xl font-extrabold text-green-900">Farmer’s</h1>
          <h2 className="text-7xl font-extrabold text-green-700">MARKET</h2>

          <p className="mt-4 text-gray-700 text-lg">
            AI powered tools for smarter farming
          </p>

          <button className="mt-6 bg-gradient-to-r from-green-600 to-lime-500 
                             text-white px-8 py-3 rounded-full shadow-xl 
                             hover:scale-105 transition">
            Explore Tools →
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 animate-fadeIn mt-10 md:mt-0">
          <img
            src="/farmer.png"
            className="rounded-3xl shadow-2xl w-[85%] mx-auto"
            alt="farmer"
          />
        </div>

      </div>
    </div>
  );
}
