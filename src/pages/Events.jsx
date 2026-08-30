import EventCard from "../components/EventCard";

function Events() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-5">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">All Events</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <EventCard title="Hackathon" date="20 Sept" venue="Seminar Hall" />
        <EventCard title="Coding Contest" date="22 Sept" venue="Computer Lab 1" />
        <EventCard title="Web Dev Workshop" date="05 Oct" venue="Computer Lab 3" />
        <EventCard title="Cyber Security Bootcamp" date="18 Oct" venue="Computer Lab 2" />
        <EventCard title="Tech Quiz" date="25 Oct" venue="Seminar Hall" />
        <EventCard title="LAN Gaming Tournament" date="02 Nov" venue="Seminar Hall" />
      </div>
    </div>
  );
}

export default Events;