import { useState } from "react";
import { useParams } from "react-router-dom";
import { projects } from "../../data/projects";

function ProjectDetails() {
  const { slug } = useParams();
  // Track which image is currently being featured
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const project = projects.find(
    item => item.slug === slug
  );

  if (!project) {
    return <h1>Project Not Found</h1>;
  }

  // Fallback if the images array is missing or empty
  const hasImages = project.images && project.images.length > 0;
  const displayImages = hasImages ? project.images : ["/storePage.png"];

  return (
    <section className="py-24 text-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* --- IMAGE GALLERY SECTION --- */}
        <div className="space-y-4">
          {/* Main Featured Image */}
          <div className="aspect-video w-full overflow-hidden rounded-3xl bg-slate-900">
            <img
              src={displayImages[activeImageIdx]}
              alt={`${project.title} screenshot ${activeImageIdx + 1}`}
              className="w-full h-full object-fit transition-all duration-300"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/storePage.png";
              }}
            />
          </div>

          {/* Thumbnails Row (Only shows if there are multiple images) */}
          {displayImages.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
              {displayImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-video w-32 shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    activeImageIdx === idx ? "border-sky-500 scale-95" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={imgUrl} 
                   
                    className="w-full h-full object-cover" 
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        {/* ----------------------------- */}

        <h1 className="text-6xl font-bold mt-10">
          {project.title}
        </h1>

        <p className="mt-6 text-slate-300 text-lg leading-relaxed">
          {project.description}
        </p>

        <h2 className="text-3xl mt-12 mb-6 font-semibold">
          Technologies
        </h2>

        <div className="flex gap-3 flex-wrap">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-sky-500 text-white font-medium px-4 py-2 rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>

{/* --- KEY FEATURES SECTION --- */}
{project.keyFeatures && project.keyFeatures.length > 0 && (
  <>
    <h2 className="text-3xl mt-12 mb-6 font-semibold">
      Key Features
    </h2>
    <ul className="list-decimal list-inside space-y-3 text-slate-300 max-w-4xl">
      {project.keyFeatures.map((feature, idx) => (
        <li key={idx} className="leading-relaxed pl-2 marker:text-sky-400 marker:font-bold">
          <span className="text-slate-200">{feature}</span>
        </li>
      ))}
    </ul>
  </>
)}

 {/* --- HOW TO USE SECTION --- */}
{project.usage && project.usage.length > 0 && (
  <>
    <h2 className="text-3xl mt-12 mb-6 font-semibold">
      How to Use
    </h2>
    <ol className="list-decimal list-inside space-y-3 text-slate-300 max-w-4xl">
      {project.usage.map((step, idx) => (
        <li key={idx} className="leading-relaxed pl-2 marker:text-sky-400 marker:font-bold">
          <span className="text-slate-200">{step}</span>
        </li>
      ))}
    </ol>
  </>
)}

      </div>
    </section>
  );
}

export default ProjectDetails;