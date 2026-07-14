const jobs = [
  {
    company: "Freelance Developer",
    period: "2025 - Present",
    role: "React Developer"
  }
];

function ResumeExperience() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Experience
        </h2>

        {jobs.map((job) => (
          <div
            key={job.company}
            className="glass p-8 rounded-3xl mb-6"
          >
            <h3 className="text-2xl font-bold">
              {job.company}
            </h3>

            <p className="text-sky-400 mt-2">
              {job.role}
            </p>

            <p className="text-slate-400 mt-2">
              {job.period}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default ResumeExperience;