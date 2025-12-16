export default function LearningJourney() {
  const journeySteps = [
    {
      title: "GIAIC Initiative Student",
      description:
        "Student of GIAIC Initiative (established by Governor Sindh Kamran Tessori)",
    },
    {
      title: "Started with TypeScript",
      description:
        "Began journey with TypeScript, progressed to Next.js",
    },
    {
      title: "Transitioned to Agentic AI",
      description:
        "Transitioned to Agentic AI using Python",
    },
    {
      title: "Learning Prompt Engineering",
      description:
        "Currently learning Prompt Engineering",
    },
    {
      title: "Building Technical Book",
      description:
        "Building a technical book using Spec-Driven Development, Docusaurus, and Claude CLI",
    },
  ];

  return (
    <section id="learning-journey" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          Learning Journey
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 h-full w-0.5 bg-blue-200" />

          <div className="space-y-12">
            {journeySteps.map((step, index) => (
              <div key={index} className="flex items-center gap-6">
                {/* Timeline dot */}
                <div className="relative z-10 mt-2">
                  <span className="block w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-md" />
                </div>

                {/* Content card */}
                <div className="bg-white p-6 rounded-lg shadow-md w-full">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
