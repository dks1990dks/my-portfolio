function Stats() {
  const stats = [
    { value: "25+", label: "Projects" },
    { value: "3+", label: "Years Experience" },
    { value: "15+", label: "Clients" },
    { value: "100%", label: "Responsive" }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">

        {stats.map((item) => (
          <div
            key={item.label}
            className="glass p-8 rounded-2xl text-center"
          >
            <h2 className="text-5xl font-bold text-sky-400">
              {item.value}
            </h2>

            <p className="text-slate-300 mt-3">
              {item.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;