const skills = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "MongoDB",
  "Python",
  "SQL",
  "Git"
];

function ResumeSkills() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-sky-500 px-5 py-3 rounded-xl"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ResumeSkills;