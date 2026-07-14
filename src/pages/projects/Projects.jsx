import { useState } from "react";
import { projects } from "../../data/projects";

import ProjectHero from "../../components/ProjectHero/ProjectHero";
import ProjectFilter from "../../components/ProjectFilter/ProjectFilter";
import ProjectCard from "../../components/ProjectCard/ProjectCard";

function Projects() {
  const [activeFilter, setActiveFilter] =
    useState("All");

  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "SaaS",
    "Dashboard",
    "Education"
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeFilter === "All" ||
      project.category === activeFilter;

    const matchesSearch =
      project.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <ProjectHero />

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Search */}
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              md:w-80
              mb-8
              px-5
              py-3
              rounded-xl
              glass
              outline-none
            "
          />

          {/* Filter Buttons */}
          <ProjectFilter
            categories={categories}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-slate-400">
              No projects found.
            </div>
          )}

        </div>
      </section>
    </>
  );
}

export default Projects;