import {
  FaCode,
  FaChartLine,
  FaServer,
  FaMobileAlt
} from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Web Development",
    desc: "Modern React websites and applications."
  },
  {
    icon: <FaChartLine />,
    title: "Dashboard Development",
    desc: "Business dashboards and analytics."
  },
  {
    icon: <FaServer />,
    title: "API Integration",
    desc: "REST APIs and backend connections."
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive UI",
    desc: "Mobile-first modern interfaces."
  }
];

function ServiceCards() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass p-8 rounded-3xl hover:scale-105 transition"
            >
              <div className="text-4xl text-sky-400">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {service.title}
              </h3>

              <p className="text-slate-300 mt-4">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServiceCards;