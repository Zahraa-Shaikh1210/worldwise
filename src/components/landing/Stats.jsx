export default function Stats() {
  const stats = [
    { number: "500+", label: "Investigations" },
    { number: "120K+", label: "Community Members" },
    { number: "98%", label: "Fact Accuracy" },
    { number: "24/7", label: "Live Updates" },
  ];

  return (
    <section className="py-24 bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((item) => (
            <div key={item.label}>
              <h2 className="text-5xl font-bold">{item.number}</h2>
              <p className="mt-3 text-blue-100">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}