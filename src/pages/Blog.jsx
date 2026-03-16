import { blog } from '../data/blog';

const Blog = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            The Scribe's Journal.
          </h1>
          <p className="text-xl text-slate-500">
            Thoughts on craft, performance, and the business of poetry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blog.map((post) => (
            <article key={post.id} className="flex flex-col group cursor-pointer">
              <div className="flex-grow">
                <span className="text-xs font-bold text-slate-500 tracking-wider uppercase">
                  {post.category}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 group-hover:text-slate-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="mt-4 text-base text-slate-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-slate-900">{post.author}</span>
                </div>
                <time dateTime={post.date} className="text-sm text-slate-500">
                  {post.date}
                </time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
