import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Video, X, Maximize2, Filter } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const items = [
    { id: 1, type: 'image', category: 'education', src: '/gallery1.png', title: 'Rural Education Drive' },
    { id: 2, type: 'image', category: 'health', src: '/gallery2.png', title: 'Medical Camp 2024' },
    { id: 3, type: 'image', category: 'environment', src: '/gallery3.png', title: 'Tree Plantation' },
    { id: 4, type: 'image', category: 'community', src: '/gallery4.png', title: 'Women Skill Training' },
    { id: 5, type: 'image', category: 'education', src: '/gallery5.png', title: 'Computer Lab Inauguration' },
    { id: 6, type: 'image', category: 'health', src: '/gallery6.png', title: 'Blood Donation Day' },
  ];

  const filteredItems = filter === 'all' ? items : items.filter(item => item.category === filter);

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-slate-50 py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Our Visual Journey</h2>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-navy">Capturing <span className="text-primary">Impactful</span> Moments</h1>
            <p className="text-slate-600">Explore the smiles, the hard work, and the transformation through our lens.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {['all', 'education', 'health', 'environment', 'community'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all capitalize ${
                  filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-white text-slate-500 hover:text-navy border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10 }}
                  className="relative group aspect-square rounded-[40px] overflow-hidden cursor-pointer shadow-lg"
                  onClick={() => setSelectedImage(item)}
                >
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop`;
                    }}
                  />
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                      <Maximize2 size={24} />
                    </div>
                    <h4 className="text-xl font-bold translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.title}</h4>
                    <p className="text-primary text-sm uppercase tracking-widest mt-2 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-200">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
              <X size={40} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full max-h-[80vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="w-full h-full object-contain rounded-3xl shadow-2xl"
                onError={(e) => {
                  e.target.src = `https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop`;
                }}
              />
              <div className="absolute -bottom-16 left-0 right-0 text-center text-white">
                <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
                <p className="text-primary font-medium">{selectedImage.category.toUpperCase()}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
