const achievements = [
  "25+ Projects Completed",
  "Trading Dashboards",
  "Business Applications",
  "SaaS Products"
];

function AchievementCards() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {achievements.map((item) => (
            <div
              key={item}
              className="glass p-8 rounded-2xl text-center"
            >
              {item}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default AchievementCards;