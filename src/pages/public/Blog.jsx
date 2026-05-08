import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, User, ArrowRight, Bookmark, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const posts = [
    {
      id: 1,
      title: "Why Education is the Most Powerful Weapon",
      excerpt: "Exploring the transformative power of education in breaking the cycle of poverty and empowering the next generation of leaders.",
      author: "Dr. Sameer Patil",
      date: "May 05, 2024",
      readTime: "6 min read",
      category: "Education",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "The Future of Healthcare in Rural Communities",
      excerpt: "How mobile clinics and telemedicine are revolutionizing health access for remote villages and improving life expectancy.",
      author: "Anjali Deshmukh",
      date: "April 28, 2024",
      readTime: "8 min read",
      category: "Health",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Sustainable Living: Tips for a Greener Planet",
      excerpt: "Simple changes you can make in your daily life to contribute to environmental conservation and combat climate change.",
      author: "Robert Wilson",
      date: "April 20, 2024",
      readTime: "5 min read",
      category: "Environment",
      img: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=2013&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Empowering Women through Micro-Entrepreneurship",
      excerpt: "Success stories of women who started small businesses with the help of our skill training programs and financial support.",
      author: "Meera Reddy",
      date: "April 12, 2024",
      readTime: "7 min read",
      category: "Community",
      img: "https://images.unsplash.com/photo-1489993196223-bc1b0849bca1?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-navy py-24 text-white relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">News & Stories</h2>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Our Latest <span className="text-primary">Insights</span> and Updates.
            </h1>
            <div className="relative group max-w-md pt-4">
              <Search className="absolute left-4 top-[2.1rem] text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full bg-white/10 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all backdrop-blur-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-12">
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row gap-8 group"
                >
                  <div className="md:w-2/5 aspect-[4/3] rounded-[32px] overflow-hidden shadow-xl shrink-0">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex-grow space-y-4 py-2">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">{post.category}</span>
                      <span className="text-slate-400 text-sm flex items-center gap-1.5">
                        <Clock size={14} /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-navy group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?u=${post.author}`} alt={post.author} />
                        </div>
                        <span className="text-sm font-bold text-navy">{post.author}</span>
                      </div>
                      <Link to={`/blog/${post.id}`} className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                        Read More <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}

              {filteredPosts.length === 0 && (
                <div className="text-center py-20 bg-slate-50 rounded-[40px]">
                  <h3 className="text-2xl font-bold text-navy">No articles found</h3>
                  <p className="text-slate-500 mt-2">Try a different search term.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-10">
              {/* Popular Categories */}
              <div className="bg-white rounded-[40px] p-8 shadow-lg border border-slate-100">
                <h4 className="text-xl font-bold text-navy mb-6">Categories</h4>
                <div className="flex flex-wrap gap-3">
                  {['Education', 'Health', 'Environment', 'Community', 'Impact', 'Volunteering'].map((cat) => (
                    <button key={cat} className="px-4 py-2 bg-slate-50 hover:bg-primary hover:text-white transition-colors rounded-xl text-sm font-bold text-slate-600">
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-primary rounded-[40px] p-8 text-white space-y-6 shadow-xl shadow-primary/20">
                <Bookmark size={40} />
                <h4 className="text-2xl font-bold">Stay Updated</h4>
                <p className="text-white/80 text-sm leading-relaxed">Get the latest impact stories and news delivered to your inbox weekly.</p>
                <form className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="w-full bg-white/20 border border-white/20 rounded-xl py-3 px-4 placeholder:text-white/50 focus:outline-none focus:bg-white/30 transition-all"
                  />
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-slate-100 shadow-none">
                    Subscribe Now
                  </Button>
                </form>
              </div>

              {/* Trending Posts */}
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-navy">Trending Stories</h4>
                <div className="space-y-6">
                  {posts.slice(0, 3).map((post) => (
                    <div key={post.id} className="flex gap-4 group cursor-pointer">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                        <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-navy line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h5>
                        <p className="text-xs text-slate-400 font-medium">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
