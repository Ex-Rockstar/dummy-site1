import { workshops } from '../data/workshops';

const Workshops = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            Learn with Us.
          </h1>
          <p className="text-xl text-slate-500">
            Creative writing and performance workshops designed to help you find your voice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {workshops.map((workshop) => (
            <div key={workshop.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4 gap-4">
                <h3 className="text-2xl font-bold text-slate-900">{workshop.title}</h3>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full whitespace-nowrap">
                  {workshop.level}
                </span>
              </div>
              <p className="text-slate-600 mb-6 flex-grow text-base leading-relaxed">
                {workshop.description}
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm mb-6 pb-6 border-b border-slate-100">
                 <div>
                   <p className="text-slate-400 mb-1">Date</p>
                   <p className="font-medium text-slate-900">{workshop.date}</p>
                 </div>
                 <div>
                   <p className="text-slate-400 mb-1">Instructor</p>
                   <p className="font-medium text-slate-900">{workshop.instructor}</p>
                 </div>
              </div>
              <button className="w-full py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors">
                Register Interest
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workshops;
