export default function Features() {
  const data = [
    { title: "AI Crop Disease", desc: "Upload leaf photo & get result instantly" },
    { title: "Price Prediction", desc: "5 years data based analysis" },
    { title: "Farm Manager", desc: "Track expenses & profits" },
  ];

  return (
    <div className="py-20 bg-white">
      <h2 className="text-center text-4xl font-extrabold text-green-800">
        Our Tools
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10 mt-12">
        {data.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-2xl shadow-lg border border-green-200
                       hover:shadow-2xl hover:scale-105 transition-all cursor-pointer
                       hover:border-green-500"
          >
            <h3 className="text-2xl font-bold text-green-700">{item.title}</h3>
            <p className="mt-2 text-gray-700">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
