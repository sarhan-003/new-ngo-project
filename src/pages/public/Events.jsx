import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Filter, Search, Clock } from 'lucide-react';
import Button from '../../components/ui/Button';

const Events = () => {
  const [filter, setFilter] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  const events = [
    {
      id: 1,
      title: "Clean Ocean Drive 2024",
      date: "May 25, 2024",
      time: "07:00 AM",
      location: "Juhu Beach, Mumbai",
      category: "Environment",
      status: "upcoming",
      img: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?q=80&w=2070&auto=format&fit=crop",
      desc: "Join us for a massive beach cleanup drive to protect our marine life."
    },
    {
      id: 2,
      title: "Digital Literacy Workshop",
      date: "June 10, 2024",
      time: "10:30 AM",
      location: "Community Hall, Pune",
      category: "Education",
      status: "upcoming",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
      desc: "Teaching basic computer skills and internet safety to elders in our community."
    },
    {
      id: 3,
      title: "Blood Donation Camp",
      date: "March 15, 2024",
      time: "09:00 AM",
      location: "Global Care HQ",
      category: "Health",
      status: "past",
      img: "https://images.unsplash.com/photo-1615461066870-40b124f293db?q=80&w=2034&auto=format&fit=crop",
      desc: "Our annual blood donation drive saw a record-breaking participation this year."
    },
    {
      id: 4,
      title: "Tree Plantation Drive",
      date: "April 22, 2024",
      time: "06:30 AM",
      location: "Sanjay Gandhi National Park",
      category: "Environment",
      status: "past",
      img: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=2013&auto=format&fit=crop",
      desc: "Celebrating Earth Day by planting over 1000 indigenous saplings."
    }
  ];

  const filteredEvents = events.filter(e => 
    (filter === 'all' || e.status === filter) &&
    e.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-slate-50 py-20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Join Our Drives</h2>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-navy">Events & Initiatives</h1>
              <p className="text-slate-600 max-w-xl">
                Stay updated with our latest activities and find ways to participate and make a difference.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative group flex-grow md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="Search events..."
                  className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary transition-all shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
                {['upcoming', 'past', 'all'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
                      filter === tab ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-navy'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-[32px] overflow-hidden shadow-lg border border-slate-100 flex flex-col group hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative overflow-hidden h-64">
                    <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-navy shadow-sm flex items-center gap-2">
                      <Clock size={14} className="text-primary" />
                      {event.time}
                    </div>
                    <div className="absolute top-4 left-4 bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
                      {event.category}
                    </div>
                  </div>

                  <div className="p-8 flex-grow flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm font-bold text-primary">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={16} />
                          {event.date}
                        </span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full" />
                        <span className="flex items-center gap-1.5 text-slate-500">
                          <MapPin size={16} className="text-primary" />
                          {event.location}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-navy group-hover:text-primary transition-colors">{event.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{event.desc}</p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                      {event.status === 'upcoming' ? (
                        <Button className="w-full">
                          Register Now
                          <ArrowRight size={18} />
                        </Button>
                      ) : (
                        <Button variant="outline" className="w-full border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-navy">
                          View Highlights
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-20 space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-bold text-navy">No events found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Events;
