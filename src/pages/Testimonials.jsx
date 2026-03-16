import { testimonials } from '../data/testimonials';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
  return (
    <div className="bg-slate-900 min-h-screen py-20 text-white animate-fade-in relative overflow-hidden">
      <div className="absolute opacity-5 top-0 left-0 w-full h-full" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc0MCcgaGVpZ2h0PSc0MCc+CiAgPHBhdGggZD0nTTIwIDJMOCAyOEgzaDZMMTQgMkg4bTEwIDB2MjZIMThWMlo0IDMyVjBIMXYzMkgyem0yOC0yNmw2IDYtNSA1LTEtMVptLTQtNGwtNiAyMCA2LS02Wi0zMyAyNGw2LTIwLTQgNnptLTYtMjBMODIzMmgtMkwxMiAzMmgtMnYyaDJWM3pttMTAgMEwwIDUwdjUwSDV2MTBINXptLTEtMTBMMTg1MGgtVjlIMTh2MTBIMTh6JwpzbWwtaGVpZ2h0PScwJyAvPjwvc3ZnPg==')" }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold sm:text-5xl mb-4 text-white">
            Client Stories.
          </h1>
          <p className="text-xl text-slate-400">
            Don't just take our word for it. Read the experiences of those who commissioned us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
             <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
