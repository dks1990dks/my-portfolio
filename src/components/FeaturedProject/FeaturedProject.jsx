import { Link } from "react-router-dom";

function FeaturedProject() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-12">Featured Project</h2>

        <div className="glass rounded-3xl overflow-hidden grid lg:grid-cols-2">
          <div className="bg-white h-96">
            <img
              src={`${import.meta.env.BASE_URL}storePage.png`}
              alt="E-commerce platform homepage mockup showing vendor storefront layout with product cards and analytics panels in a polished dashboard environment"
            />
          </div>

          <div className="p-10">
            <p className="text-sky-400">E-commerce SaaS</p>

            <h3 className="text-4xl font-bold mt-4">
              Multi Vendor Platform
            </h3>

            <p className="text-slate-300 mt-6">
              Complete e-commerce management system with analytics, inventory,
              payments, orders, and customer dashboard.
            </p>

            <div className="flex gap-3 mt-8">
              <span className="bg-sky-500 px-4 py-2 rounded">React</span>
              <span className="bg-sky-500 px-4 py-2 rounded">Tailwind</span>
              <span className="bg-sky-500 px-4 py-2 rounded">Node.js</span>
            </div>

            <Link to="/projects" className="inline-block mt-10 text-sky-400">
              View Case Study →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;