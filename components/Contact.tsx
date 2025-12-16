export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Contact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {/* Email */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Email
            </h3>
            <a
              href="fatehmd4449@gmail.com"
              className="text-blue-600 hover:underline"
            >
              fatehmd4449@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Phone
            </h3>
            <a
              href="tel:03144431232"
              className="text-blue-600 hover:underline"
            >
              03144431232
            </a>
          </div>

          {/* GitHub */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              GitHub
            </h3>
            <a
              href="https://github.com/itxfatehmdkk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              https://github.com/itxfatehmdkk
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 border-t border-gray-300 pt-6">
          <p>© {new Date().getFullYear()} Fateh Mohammad. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
