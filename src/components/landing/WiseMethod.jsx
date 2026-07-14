export default function WiseMethod() {
  const steps = [
    {
      title: "Watch",
      desc: "Collect videos, images and reports from trusted sources.",
    },
    {
      title: "Investigate",
      desc: "Compare evidence with multiple perspectives and timelines.",
    },
    {
      title: "Solve",
      desc: "Generate unbiased conclusions backed by verified facts.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-900">
          The WISE Method
        </h2>

        <p className="mt-5 text-center text-slate-600 max-w-2xl mx-auto">
          Every investigation follows a structured framework that helps you
          discover facts instead of opinions.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-blue-900">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}