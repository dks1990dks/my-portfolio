const timeline = [
  {
    year: "2024",
    title: "Started Web Development"
  },
  {
    year: "2025",
    title: "Built Dashboard Applications"
  },
  {
    year: "2026",
    title: "Freelance React Developer"
  }
];

function Journey() {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Career Journey
        </h2>

        <div className="border-l-2 border-sky-500">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="ml-8 mb-12 relative"
            >
              <div className="absolute -left-10 top-2 w-4 h-4 rounded-full bg-sky-500" />

              <h3 className="text-2xl font-semibold">
                {item.year}
              </h3>

              <p className="text-slate-300 mt-2">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Journey;