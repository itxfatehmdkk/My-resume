export default function Skills() {
  const technicalSkills = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js',
    'Python', 'FastAPI', 'OpenAI Agent SDK', 'MS Word', 'MS Excel'
  ];

  return (
    <section id="skills" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Technical Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {technicalSkills.map((skill, index) => (
            <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow">
              <span className="font-medium text-gray-700">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}