const technologies = [
  "React",
  "Vite",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "Python",
  "SQL"
];

function TechStack() {
  return (
    <section className="py-20 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-4xl font-bold mb-12 text-center md:text-left">
          Technology Stack
        </h2>

        {/* Changed grid-cols-2 for mobile so it doesn't stack into 1 massive column */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="glass rounded-2xl p-6 text-center font-medium tracking-wide
                         transition-all duration-300 ease-in-out
                         hover:-translate-y-1 hover:shadow-xl hover:border-slate-700"
            >
              {tech}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TechStack;