import { useState } from "react";

function EventCard({ title, date, venue }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      {/* Event Card */}
      <div
        onClick={() => setShowInfo(true)}
        className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md hover:scale-[1.02] transition cursor-pointer"
      >
        <h3 className="text-lg font-semibold text-slate-800">
          {title}
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Date: {date}
        </p>

        <p className="text-sm text-gray-600">
          Venue: {venue}
        </p>

        <p className="text-xs text-slate-500 mt-2">
          Click to view details →
        </p>
      </div>

      {/* Information Box */}
      {showInfo && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div
            className="bg-white rounded-xl shadow-xl w-[90%] max-w-md p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}
            <button
              onClick={() => setShowInfo(false)}
              className="absolute top-3 right-4 text-gray-500 text-xl hover:text-gray-800"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              {title}
            </h2>

            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <strong>📅 Date:</strong> {date}
              </p>

              <p>
                <strong>📍 Venue:</strong> {venue}
              </p>

              <p>
                <strong>🎓 Organized By:</strong> College Event Hub
              </p>

              <p>
                <strong>👥 Participants:</strong> All interested college students
              </p>
            </div>

            <div className="mt-4">
              <h3 className="font-semibold text-slate-800 mb-1">
                About the Event
              </h3>

              <p className="text-sm text-gray-600 leading-6">
                Join us for this exciting college event. Students can
                participate, learn new things, meet other students and
                enjoy an engaging experience.
              </p>
            </div>

            <button
              onClick={() => setShowInfo(false)}
              className="mt-5 bg-slate-800 text-white px-5 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
            >
              Close
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default EventCard;