const jobs = [
  {
    company: "Freelance Developer",
    period: "2025 - Present",
    role: "React Developer",
    description:
      "Building dashboards, business software and modern web applications."
  }
];

function WorkExperience() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Work Experience
        </h2>

        {jobs.map((job) => (
          <div
            key={job.company}
            className="glass p-8 rounded-3xl mb-6"
          >
            <h3 className="text-3xl font-bold">
              {job.company}
            </h3>

            <p className="text-sky-400 mt-2">
              {job.role}
            </p>

            <p className="text-slate-400 mt-2">
              {job.period}
            </p>

            <p className="mt-4 text-slate-300">
              {job.description}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default WorkExperience;