import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-800 text-white px-6 py-3">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
 <Link to="/"className="text-1px">IT College</Link>
        <div className="flex gap-6 text-sm">
          <Link to="/" className="hover:text-slate-300 transition">Home</Link>
          <Link to="/events" className="hover:text-slate-300 transition">Events</Link>
          <Link to="/register" className="hover:text-slate-300 transition">Register</Link>
          <Link to="/about" className="hover:text-slate-300 transition">About</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;