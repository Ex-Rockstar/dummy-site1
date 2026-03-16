const Pricing = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 animate-fade-in text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold sm:text-5xl mb-4">
            Transparent Pricing.
          </h1>
          <p className="text-xl text-slate-500">
            Valuing the time, research, and emotional labor that goes into every single line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Tier 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Personal Tier</h3>
            <p className="text-slate-500 mb-6 flex-grow">For individuals seeking custom vows, memorial poems, or anniversary pieces.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold tracking-tight">₹12,000</span>
              <span className="text-slate-500 font-medium">/starting</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                1-hour discovery call
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Up to 30 lines of custom poetry
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Two rounds of revisions
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Digital delivery (PDF)
              </li>
            </ul>
            <button className="w-full bg-slate-100 text-slate-900 rounded-xl py-3 font-semibold hover:bg-slate-200 transition-colors mt-auto">
              Inquire
            </button>
          </div>

          {/* Tier 2 */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col transform md:-translate-y-4 text-white relative">
            <div className="absolute top-0 right-8 transform -translate-y-1/2">
              <span className="bg-slate-100 text-slate-900 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">Most Popular</span>
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Event Performance</h3>
            <p className="text-slate-400 mb-6 flex-grow">Live spoken-word artistry for literary festivals, private galas, and college fests.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold tracking-tight text-white">₹35,000</span>
              <span className="text-slate-400 font-medium">/event</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-sm text-slate-300">
                <svg className="w-5 h-5 text-slate-100 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                1 to 2 Live Performers
              </li>
              <li className="flex items-center text-sm text-slate-300">
                <svg className="w-5 h-5 text-slate-100 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                30-45 Minute Set
              </li>
              <li className="flex items-center text-sm text-slate-300">
                <svg className="w-5 h-5 text-slate-100 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Curated thematic selection
              </li>
              <li className="flex items-center text-sm text-slate-300">
                <svg className="w-5 h-5 text-slate-100 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Optional Q&A Session
              </li>
            </ul>
            <button className="w-full bg-white text-slate-900 rounded-xl py-3 font-semibold hover:bg-slate-100 transition-colors mt-auto">
              Book a Performer
            </button>
          </div>

          {/* Tier 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Corporate Storytelling</h3>
            <p className="text-slate-500 mb-6 flex-grow">For brands looking to craft poetic mission statements, product launches, or podcast intros.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold tracking-tight">₹50,000</span>
              <span className="text-slate-500 font-medium">/project</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Comprehensive brand workshop
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Studio audio recording included
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Commercial usage rights
              </li>
              <li className="flex items-center text-sm text-slate-700">
                <svg className="w-5 h-5 text-slate-900 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Unlimited revisions for 30 days
              </li>
            </ul>
            <button className="w-full bg-slate-100 text-slate-900 rounded-xl py-3 font-semibold hover:bg-slate-200 transition-colors mt-auto">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
