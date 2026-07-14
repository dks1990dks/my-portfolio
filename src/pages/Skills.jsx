const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind",
  "Node.js",
  "MongoDB",
  "Python"
];

const Skills = () => {
  return (
    <div className="max-w-5xl mx-auto py-20">
      <h2 className="text-5xl text-sky-400 mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-800 p-5 rounded-lg text-center"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;