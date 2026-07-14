const projects = [
  "E-commerce SaaS",
  "Trading Dashboard",
  "School LMS",
  "Invoice Dashboard"
];

function ResumeProjects() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {projects.map((project) => (
            <div
              key={project}
              className="glass p-8 rounded-2xl"
            >
              {project}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ResumeProjects;