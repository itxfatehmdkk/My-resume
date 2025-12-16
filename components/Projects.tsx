export default function Projects() {
  const projects = [
    {
      title: "OpenAI Agent SDK Projects",
      description: "Developed multiple simple yet meaningful projects using the OpenAI Agent SDK",
      technologies: ["OpenAI Agent SDK"]
    },
    {
      title: "Backend Services",
      description: "Built backend services using Python and FastAPI",
      technologies: ["Python", "FastAPI"]
    },
    {
      title: "Next.js Applications",
      description: "Created learning and experimental applications using Next.js",
      technologies: ["Next.js", "TypeScript"]
    }
  ];

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Projects</h2>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-50 rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
              <p className="text-gray-600 mt-2">{project.description}</p>
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Technologies used:</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}