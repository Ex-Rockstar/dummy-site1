import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import PoemCard from '../components/PoemCard';
import TestimonialCard from '../components/TestimonialCard';
import { services } from '../data/services';
import { poems } from '../data/poems';
import { testimonials } from '../data/testimonials';
import { Link } from 'react-router-dom';

const Home = () => {
  const featuredServices = services.slice(0, 3);
  const featuredPoems = poems.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 4);

  return (
    <div>
      <Hero />
      
      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Crafted Services</h2>
            <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
              From personal declarations to corporate anthems, our poetic services are designed to resonate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex py-3 px-6 border border-slate-300 rounded-full shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 transition-colors">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-baseline mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Recent Verses</h2>
              <p className="mt-2 text-slate-500">A glimpse into our studio's latest creations.</p>
            </div>
            <Link to="/portfolio" className="text-sm font-semibold text-slate-900 hover:text-slate-600 flex items-center group">
              Read Portfolio
              <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPoems.map(poem => (
              <PoemCard key={poem.id} poem={poem} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute opacity-10 top-0 left-0 w-full h-full" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc0MCcgaGVpZ2h0PSc0MCc+CiAgPHBhdGggZD0nTTIwIDJMOCAyOEgzaDZMMTQgMkg4bTEwIDB2MjZIMThWMlo0IDMyVjBIMXYzMkgyem0yOC0yNmw2IDYtNSA1LTEtMVptLTQtNGwtNiAyMCA2LS02Wi0zMyAyNGw2LTIwLTQgNnptLTYtMjBMODIzMmgtMkwxMiAzMmgtMnYyaDJWM3pttMTAgMEwwIDUwdjUwSDV2MTBINXptLTEtMTBMMTg1MGgtVjlIMTh2MTBIMTh6JwpzbWwtaGVpZ2h0PScwJyAvPjwvc3ZnPg==')" }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold sm:text-4xl text-white">Words That Moved People</h2>
            <p className="mt-4 text-xl text-slate-300">
              Hear what our clients have to say about their VerseForge experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTestimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-xl p-6">
                 <p className="text-slate-300 italic text-sm mb-4 leading-relaxed line-clamp-4">"{testimonial.text}"</p>
                 <div className="text-white font-bold text-sm">{testimonial.name}</div>
                 <div className="text-slate-400 text-xs mt-1">{testimonial.occasion}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">Ready to find your words?</h2>
          <p className="text-xl text-slate-500 mb-10">Whether it's for a wedding, a memorial, or a brand launch, our team is ready to craft your narrative.</p>
          <Link to="/contact" className="inline-flex rounded-md shadow">
            <span className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-slate-900 hover:bg-slate-800 transition-colors">
              Request a Commission
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
