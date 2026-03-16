const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow animate-fade-in group relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-slate-900 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
      
      <div className="md:w-1/4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 pr-0 md:pr-6">
        <span className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Date</span>
        <span className="text-lg font-bold text-slate-900">{event.date}</span>
      </div>
      
      <div className="md:w-3/4 flex flex-col justify-center">
        <div className="flex items-center justify-between xl:justify-start gap-4 mb-2">
          <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
            {event.city}
          </span>
        </div>
        <p className="text-sm text-slate-500 mb-3 flex items-center">
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {event.venue}
        </p>
        <p className="text-slate-600 text-sm leading-relaxed">
          {event.description}
        </p>
      </div>
    </div>
  );
};

export default EventCard;
