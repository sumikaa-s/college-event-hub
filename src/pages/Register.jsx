function Register() {
  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        Event Registration
      </h1>

      <form className="bg-white p-6 rounded-xl shadow-md space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded-lg p-3"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3"
        />

        <select className="w-full border rounded-lg p-3">
          <option>Select Event</option>
          <option>Orientation Program</option>
          <option>Tech Talk</option>
        <option>Hackathon</option>
        <option>Coding Contest</option>
        <option>Web Dev Workshop</option>
        <option>Cyber Security Bootcamp</option>
        <option>Tech Quiz</option>
        <option>LAN Gaming Tournament</option>
        </select>

        <select className="w-full border rounded-lg p-3">
          <option>Select Program</option>
          <option>B.Sc. CSIT</option>
          <option>BIT</option>
          <option>BCA</option>
        </select>

        <select className="w-full border rounded-lg p-3">
          <option>Select Semester</option>
          <option>1st</option>
          <option>2nd</option>
          <option>3rd</option>
          <option>4th</option>
          <option>5th</option>
          <option>6th</option>
          <option>7th</option>
          <option>8th</option>
        </select>

        <button className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;