const steps = [
  "Requirement Analysis",
  "UI Design",
  "Development",
  "Testing",
  "Deployment"
];

function ProcessTimeline() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold mb-12">
          My Process
        </h2>

        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div
              key={step}
              className="glass p-8 rounded-2xl text-center"
            >
              <div className="text-sky-400 text-3xl font-bold">
                0{index + 1}
              </div>

              <h3 className="mt-4">
                {step}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProcessTimeline;