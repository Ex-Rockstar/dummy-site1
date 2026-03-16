import { publications } from '../data/publications';

const Publications = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            In Print.
          </h1>
          <p className="text-xl text-slate-500">
            A selection of journals, magazines, and anthologies featuring VerseForge artists.
          </p>
        </div>

        <div className="space-y-8">
          {publications.map((item) => (
            <div key={item.id} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow group flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-600 transition-colors">{item.name}</h3>
                <div className="flex items-center gap-3 mt-1 mb-3">
                  <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{item.type}</span>
                  <span className="text-sm text-slate-500">{item.frequency}</span>
                </div>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </div>
              <a href="#" className="flex-shrink-0 text-sm font-medium text-slate-900 border border-slate-300 rounded-full px-4 py-2 hover:bg-slate-50 transition-colors">
                View Feature
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publications;
