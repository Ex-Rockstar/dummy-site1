import { poems } from '../data/poems';
import PoemCard from '../components/PoemCard';

const Portfolio = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            Our Portfolio.
          </h1>
          <p className="text-xl text-slate-500">
            A curated selection of free verse, spoken word, and structured sonnets crafted by our studio.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {poems.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>

        <div className="mt-20 text-center">
           <h2 className="text-2xl font-bold text-slate-900 mb-6">Want to commission a piece?</h2>
           <a href="/contact" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-slate-900 hover:bg-slate-800 transition-colors shadow-lg">
             Contact the Studio
           </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
