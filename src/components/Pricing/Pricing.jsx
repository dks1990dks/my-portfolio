const plans = [
  {
    title: "Starter",
    price: "₹10k+",
    features: [
      "Single Page Website",
      "Responsive Design",
      "Contact Form"
    ]
  },
  {
    title: "Professional",
    price: "₹30k+",
    features: [
      "Multi-page Website",
      "Dashboard",
      "API Integration"
    ]
  },
  {
    title: "Business",
    price: "₹50k+",
    features: [
      "SaaS Application",
      "Admin Panel",
      "Database Integration"
    ]
  }
];

function Pricing() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold mb-12">
          Pricing
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className="glass rounded-3xl p-10"
            >
              <h3 className="text-3xl font-bold">
                {plan.title}
              </h3>

              <div className="text-5xl text-sky-400 mt-6">
                {plan.price}
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((item) => (
                  <li key={item}>
                    ✓ {item}
                  </li>
                ))}
              </ul>

              <button className="mt-8 bg-sky-500 px-6 py-3 rounded-xl w-full">
                Get Started
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Pricing;