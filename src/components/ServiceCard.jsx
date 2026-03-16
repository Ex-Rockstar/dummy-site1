const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col h-full animate-fade-in">
      <div className="mb-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
          {service.category}
        </span>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-600 transition-colors">
        {service.title}
      </h3>
      <p className="text-slate-600 mb-6 flex-grow text-sm leading-relaxed">
        {service.description}
      </p>
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-auto">
        <span className="text-sm font-semibold text-slate-900">{service.price}</span>
        <span className="text-xs text-slate-500">{service.duration}</span>
      </div>
    </div>
  );
};

export default ServiceCard;
