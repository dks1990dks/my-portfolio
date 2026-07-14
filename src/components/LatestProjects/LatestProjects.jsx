function LatestProjects() {
  const projects = [
    "Trading Dashboard",
    "School LMS",
    "Invoice Dashboard"
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold mb-10">
          Latest Work
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-2xl">
                {project}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default LatestProjects;