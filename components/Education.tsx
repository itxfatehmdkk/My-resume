export default function Education() {
  const educationItems = [
    {
      degree: "Bachelor's Degree in Applied Linguistics",
      institution: "Department of English, University of Sindh, Jamshoro",
      details: "Four-year program (equivalent to a Master's degree)",
      skills: [
        "Effective communication",
        "Critical thinking",
        "Problem-solving",
        "Collaborative learning",
        "Cultural sensitivity"
      ]
    },
    {
      degree: "Intermediate (Grade B)",
      institution: "Board of Intermediate and Secondary Education, Hyderabad",
      details: "",
      skills: []
    },
    {
      degree: "Matriculation (Grade A)",
      institution: "Board of Intermediate and Secondary Education, Hyderabad",
      details: "",
      skills: []
    }
  ];

  return (
    <section id="education" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Education</h2>
        <div className="space-y-8">
          {educationItems.map((edu, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
              <p className="text-gray-600 mt-1">{edu.institution}</p>
              {edu.details && <p className="text-gray-500 italic mt-2">{edu.details}</p>}

              {edu.skills.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-gray-700 mb-2">Key skills developed:</h4>
                  <ul className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {edu.skills.map((skill, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        <span className="text-gray-600">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}