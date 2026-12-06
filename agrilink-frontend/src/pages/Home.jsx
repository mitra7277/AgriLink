import ProductSlider from "../components/ProductSlider";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  return (
    <div className="pt-20 px-6 md:px-16 bg-gradient-to-br from-green-50 to-green-100 min-h-screen">

      {/* GRID WRAPPER */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-6 animate-fadeIn">

          <p className="text-green-700 font-semibold tracking-wide">
            SMART FARMING • DIRECT MARKETPLACE
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Connect <span className="text-green-700">Farmers</span><br />
            directly with <span className="text-green-600">Buyers</span>.
          </h1>

          <p className="text-gray-700 text-lg max-w-lg">
            AgriLink helps farmers sell crops at better prices while buyers
            discover fresh, quality produce with full transparency.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md font-semibold flex items-center gap-2">
              🌱 Start Selling
            </button>

            <button className="bg-white hover:bg-gray-100 text-green-700 border border-green-300 px-6 py-3 rounded-xl shadow font-semibold flex items-center gap-2">
              🛒 Browse Marketplace
            </button>
          </div>

          {/* STATS */}
          <div className="flex gap-10 mt-8">
            <div>
              <p className="text-3xl font-bold text-green-700">120+</p>
              <p className="text-gray-600 text-sm">Active Farmers</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-green-700">350+</p>
              <p className="text-gray-600 text-sm">Successful Deals</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div className="animate-slideUp">
          <ProductSlider
            images={[
              "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
              "https://source.unsplash.com/featured/?farm",
              "https://source.unsplash.com/featured/?agriculture",
            ]}
          />
        </div>
      </div>

      {/* WEATHER CARD BELOW CONTENT */}
      <div className="mt-16 flex justify-center">
        <WeatherCard city="Patna" />
      </div>

    </div>
  );
}
