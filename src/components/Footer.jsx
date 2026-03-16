import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold text-white mb-4">VerseForge Studios</h2>
          <p className="text-sm">
            A professional custom poetry and spoken-word creative studio based in Chennai, India.
          </p>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/team" className="hover:text-white transition-colors">Our Team</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Work</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link to="/publications" className="hover:text-white transition-colors">Publications</Link></li>
            <li><Link to="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Community</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/events" className="hover:text-white transition-colors">Events & Open Mics</Link></li>
            <li><Link to="/workshops" className="hover:text-white transition-colors">Workshops</Link></li>
            <li><Link to="/collaborations" className="hover:text-white transition-colors">Collaborator Network</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
        &copy; {new Date().getFullYear()} VerseForge Studios, Chennai. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
