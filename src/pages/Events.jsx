import { events } from '../data/events';
import EventCard from '../components/EventCard';

const Events = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            Upcoming Events.
          </h1>
          <p className="text-xl text-slate-500">
            Open mics, poetry slams, and spoken word showcases across the subcontinent.
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
