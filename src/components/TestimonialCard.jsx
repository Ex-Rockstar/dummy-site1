const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-slate-50 rounded-2xl p-8 relative isolate animate-fade-in group hover:bg-slate-100 transition-colors">
      <div className="absolute top-6 left-6 text-slate-200 -z-10 transition-transform group-hover:scale-110">
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-12 h-12" aria-hidden="true">
          <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
        </svg>
      </div>
      <p className="text-slate-700 italic mb-6 relative z-10 text-base leading-relaxed">
        "{testimonial.text}"
      </p>
      <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-auto">
        <div>
          <p className="text-sm font-bold text-slate-900">{testimonial.name}</p>
          <p className="text-xs text-slate-500">{testimonial.occasion}</p>
        </div>
        <span className="text-xs font-medium text-slate-500 uppercase flex items-center">
           <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {testimonial.city}
        </span>
      </div>
    </div>
  );
};

export default TestimonialCard;
