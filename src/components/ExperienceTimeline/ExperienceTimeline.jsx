const timeline = [
  {
    year: "2024",
    title: "Started Web Development",
    description:
      "Learned HTML, CSS, JavaScript and responsive design."
  },
  {
    year: "2025",
    title: "Built Business Applications",
    description:
      "Developed dashboards, invoice systems and LMS projects."
  },
  {
    year: "2026",
    title: "Freelance Developer",
    description:
      "Creating React applications and SaaS platforms."
  }
];

function ExperienceTimeline() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Career Timeline
        </h2>

        <div className="border-l-2 border-sky-500">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="ml-8 mb-12 relative"
            >
              <div className="absolute -left-10 top-2 w-5 h-5 rounded-full bg-sky-500"></div>

              <h3 className="text-2xl font-bold">
                {item.year}
              </h3>

              <h4 className="text-sky-400 mt-2">
                {item.title}
              </h4>

              <p className="text-slate-300 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ExperienceTimeline;