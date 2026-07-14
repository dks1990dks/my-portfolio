import { FaCode, FaServer, FaChartLine } from "react-icons/fa";

function ServicesPreview() {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
    },
    {
      icon: <FaServer />,
      title: "API Integration",
    },
    {
      icon: <FaChartLine />,
      title: "Dashboard Apps",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-10">Services</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="glass p-8 rounded-2xl">
              <div className="text-4xl text-sky-400">{service.icon}</div>

              <h3 className="text-2xl mt-5">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
