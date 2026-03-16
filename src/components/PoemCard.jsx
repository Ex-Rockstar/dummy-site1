const PoemCard = ({ poem }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 transition-all hover:shadow-lg flex flex-col h-full animate-fade-in">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold font-serif text-slate-900 leading-tight">
            {poem.title}
          </h3>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 whitespace-nowrap ml-2">
            {poem.style}
          </span>
        </div>
        <div className="mb-6 p-4 bg-slate-50 rounded-lg border-l-4 border-slate-300 font-serif italic text-slate-700 text-sm">
          {poem.lines.map((line, idx) => (
            <p key={idx} className="mb-1 leading-relaxed">{line}</p>
          ))}
          <p className="mt-2 text-xs text-slate-400 font-sans not-italic">— Excerpt</p>
        </div>
        <p className="text-sm text-slate-600 mb-4">{poem.description}</p>
      </div>
      <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center mt-auto">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
            {poem.author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-slate-900">{poem.author}</span>
        </div>
        <span className="text-xs text-slate-500 uppercase tracking-wider">{poem.theme}</span>
      </div>
    </div>
  );
};

export default PoemCard;
