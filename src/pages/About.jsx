function About() {
  return (
    <div className="page">
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-4">
        About
      </h1>

      <p className="text-gray-700 mb-4 leading-7">
        College Event Hub is a simple platform developed to help
        students stay updated with college activities. It provides information
        about upcoming events, workshops, seminars, sports competitions, and
        cultural programs organized throughout the academic year.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-1px font-semibold text-slate-800 mb-3">
            Past Events
          </h2>

          <ul className="space-y-1 text-gray-700">
            <li>• Orientation Program 2025</li>
            <li>• Coding Competition 2025</li>
            <li>• Sports Meet</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-1px font-semibold text-slate-800 mb-3">
            Achievements
          </h2>

          <ul className="space-y-1 text-gray-700">
            <li>💻 200+ students participated in Tech Week</li>
            <li>🎭 Successful Cultural Night with 500+ attendees</li>
            <li>⚽ Inter-department Sports Champions</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-800 text-white rounded-xl p-6 mt-8">
        <h2 className="text-2px font-semibold mb-3">Our Goal</h2>

        <p className="text-slate-200 leading-7">
          Our goal is to create a single platform where students can easily
          discover, participate in, and stay informed about college events,
          encouraging greater involvement in academic and extracurricular
          activities.
        </p>
      </div>
    </div>
    </div>
  );
}

export default About;