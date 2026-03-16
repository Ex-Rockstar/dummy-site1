import { collaborators } from '../data/collaborators';
import CollaboratorCard from '../components/CollaboratorCard';

const Collaborations = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            Our Ecosystem.
          </h1>
          <p className="text-xl text-slate-500">
            We don't work in isolation. Meet the musicians, illustrators, and organizers who help bring our words to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collaborators.map((collaborator) => (
            <CollaboratorCard key={collaborator.id} collaborator={collaborator} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collaborations;
