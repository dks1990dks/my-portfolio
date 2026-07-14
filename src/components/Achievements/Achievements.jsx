const achievements = [
  "25+ Projects Completed",
  "Dashboard Applications",
  "Trading Applications",
  "Business Automation Tools"
];

function Achievements() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <div
              key={item}
              className="glass p-8 rounded-2xl"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Achievements;