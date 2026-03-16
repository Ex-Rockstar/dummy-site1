import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
            Our Story.
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed text-justify md:text-center">
            VerseForge Studios was born from a simple belief: that in an era of fleeting digital messages, the structured, rhythmic, and intentional power of poetry is more necessary than ever.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
             <img 
               src="https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=800&h=600" 
               alt="Antique writing desk" 
               className="rounded-2xl shadow-xl border border-slate-100 object-cover w-full h-[400px]"
             />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">The Founding</h2>
            <div className="space-y-4 text-slate-600">
              <p>
                Founded in 2024 by Kavya Ramesh, VerseForge began as a small one-room desk space in the heart of Chennai, India. After a decade in traditional publishing and literary academia, Kavya realized that people were craving personalized, elevated language to mark the most significant transitions in their lives.
              </p>
              <p>
                What started as a side-project writing custom wedding vows quickly blossomed into a full-scale creative studio. We assembled a team of spoken-word artists, editors, and traditional poets who share a commitment to linguistic precision and emotional depth.
              </p>
            </div>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="bg-slate-50 rounded-3xl p-12 lg:p-20 text-center mb-20">
           <h2 className="text-3xl font-bold text-slate-900 mb-10">Mission & Vision</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-200 pb-2">Our Mission</h3>
                <p className="text-slate-600">To democratize the commissioning of poetry, making beautifully wrought language accessible for personal milestones, public events, and professional storytelling, while providing sustainable livelihoods for working poets.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-200 pb-2">Our Vision</h3>
                <p className="text-slate-600">To see a world where milestones aren't just photographed, but immortalized in verse; where corporate communication feels human; and where the ancient art of the griot and the bard is revived for the modern age.</p>
              </div>
           </div>
        </div>

        {/* Location Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">The Studio</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8">
            Our physical studio is located in the vibrant, culturally rich neighborhood of Gopalapuram, Chennai. We intentionally chose a city that seamlessly blends deep-rooted classical arts with rapid modern development—the exact same tension we explore in our poetry.
          </p>
          <div className="inline-flex gap-4 justify-center">
             <span className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">Est. 2024</span>
             <span className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">Chennai, TN</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
