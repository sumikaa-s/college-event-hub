import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";

function HomePage() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex flex-col">
      <section className="bg-slate-800 text-white flex-1 flex items-center">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-4xl font-bold">College Event Hub</h1>
          </div>

          <p className="text-gray-300 mt-5 mb-8">
            Discover workshops, seminars, sports events and cultural programs happening in our college.
          </p>

          <Link to="/events" className="inline-block bg-white text-slate-800 px-6 py-3 rounded-lg font-medium hover:bg-slate-200 hover:scale-105 transition">View Events</Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-8 w-full">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <EventCard title="Orientation Program" date="10 Sept 2026" venue="Main Hall" />
          <EventCard title="Tech Talk" date="15 Sept 2026" venue="Lab 2" />
        </div>
      </section>
    </div>
  );
}

export default HomePage;