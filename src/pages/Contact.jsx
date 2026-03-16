const Contact = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-fade-in relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
              Let's talk.
            </h1>
            <p className="text-xl text-slate-500 mb-12">
              Have an event, a wedding, or a brand that needs a poetic touch? Fill out the form, and our studio director will be in touch within 24 hours.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                 <div className="flex-shrink-0 mt-1">
                   <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 </div>
                 <div className="ml-4">
                   <h3 className="text-lg font-bold text-slate-900">VerseForge Studios</h3>
                   <p className="text-slate-600">Off Cathedral Road, Gopalapuram<br/>Chennai, Tamil Nadu 600086<br/>India</p>
                 </div>
              </div>
              <div className="flex items-start">
                 <div className="flex-shrink-0 mt-1">
                   <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 </div>
                 <div className="ml-4">
                   <h3 className="text-lg font-bold text-slate-900">Email</h3>
                   <p className="text-slate-600">commissions@verseforge.in<br/>press@verseforge.in</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-50 rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Commission Request Request</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="first_name" className="block text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" id="first_name" className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2.5 px-3 focus:outline-none focus:ring-slate-900 focus:border-slate-900" />
                </div>
                <div>
                  <label htmlFor="last_name" className="block text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" id="last_name" className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2.5 px-3 focus:outline-none focus:ring-slate-900 focus:border-slate-900" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                <input type="email" id="email" className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2.5 px-3 focus:outline-none focus:ring-slate-900 focus:border-slate-900" />
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700">Interested Service</label>
                <select id="service" className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2.5 px-3 focus:outline-none focus:ring-slate-900 focus:border-slate-900">
                  <option>Custom Wedding Vows</option>
                  <option>Memorial Poetry</option>
                  <option>Brand Storytelling</option>
                  <option>Spoken Word Performance</option>
                  <option>Creative Workshop</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Tell us your story</label>
                <textarea id="message" rows={4} className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-slate-900 focus:border-slate-900" placeholder="Briefly describe what you're looking for..."></textarea>
              </div>
              
              <button type="button" className="w-full bg-slate-900 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
