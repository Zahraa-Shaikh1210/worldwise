export default function LiveInvestigations() {
  const investigations = [
    {
      title: "MH370 Mystery",
      category: "Aviation",
    },
    {
      title: "Titan Submersible",
      category: "Ocean",
    },
    {
      title: "Dyatlov Pass",
      category: "History",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-900">
          Live Investigations
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {investigations.map((item) => (
            <div
              key={item.title}
              className="border rounded-2xl p-8 hover:shadow-xl transition"
            >
              <p className="text-blue-700 font-semibold">
                {item.category}
              </p>

              <h3 className="text-2xl font-bold mt-3 text-slate-900">
                {item.title}
              </h3>

              <button className="mt-6 text-blue-900 font-semibold">
                Read →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}