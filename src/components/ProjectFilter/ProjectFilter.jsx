function ProjectFilter({
  categories,
  activeFilter,
  setActiveFilter
}) {
  return (
    <div className="flex flex-wrap gap-4 mb-12 justify-center">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveFilter(category)}
          className={`px-6 py-3 rounded-xl transition-all duration-300 ${
            activeFilter === category
              ? "bg-sky-500 text-white"
              : "glass text-slate-300 hover:bg-slate-800"
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default ProjectFilter;