const stats = [
  {
    value: "25+",
    label: "Projects"
  },
  {
    value: "3+",
    label: "Years Learning"
  },
  {
    value: "15+",
    label: "Technologies"
  },
  {
    value: "100%",
    label: "Responsive"
  }
];

function ExperienceStats() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item) => (
            <div
              key={item.label}
              className="glass p-10 rounded-3xl text-center"
            >
              <h2 className="text-5xl font-bold text-sky-400">
                {item.value}
              </h2>

              <p className="mt-4 text-slate-300">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ExperienceStats;