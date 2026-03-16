import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              VerseForge.
            </Link>
          </div>
          <div className="hidden md:ml-6 md:flex md:space-x-8 items-center">
            <Link to="/about" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">About</Link>
            <Link to="/team" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Team</Link>
            <Link to="/services" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Services</Link>
            <Link to="/portfolio" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Portfolio</Link>
            <Link to="/events" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Events</Link>
            <Link to="/collaborations" className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors">Collaborators</Link>
            <Link to="/pricing" className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">Pricing</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
