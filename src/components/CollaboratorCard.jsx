const CollaboratorCard = ({ collaborator }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:border-slate-400 transition-colors flex flex-col h-full animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-slate-900">{collaborator.name}</h3>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
          {collaborator.domain}
        </span>
      </div>
      <p className="text-sm text-slate-600 mb-6 flex-grow leading-relaxed">
        {collaborator.description}
      </p>
      <div className="text-xs text-slate-500 flex items-center mt-auto pt-4 border-t border-slate-100">
        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        {collaborator.location}
      </div>
    </div>
  );
};

export default CollaboratorCard;
