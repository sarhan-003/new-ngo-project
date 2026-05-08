import Hero from '../../components/home/Hero';
import Stats from '../../components/home/Stats';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heart, Target, Eye, ArrowRight, Calendar } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden">
      <Hero />
      <Stats />

      {/* Mission & Vision Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Mission" 
                className="rounded-[40px] shadow-2xl"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary rounded-[40px] -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">About Global Care</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-navy">Making a difference in every life we touch.</h3>
                <p className="text-slate-600 leading-relaxed">
                  Founded in 2010, Global Care Foundation has been at the forefront of community development. We believe that sustainable change starts with empowerment and education.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-3xl space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Target size={24} />
                  </div>
                  <h4 className="text-navy text-xl font-bold">Our Mission</h4>
                  <p className="text-slate-500 text-sm">To provide basic necessities and educational opportunities to underprivileged children.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Eye size={24} />
                  </div>
                  <h4 className="text-navy text-xl font-bold">Our Vision</h4>
                  <p className="text-slate-500 text-sm">A world where every individual has the resources to live a dignified and fulfilling life.</p>
                </div>
              </div>

              <Button as={Link} to="/about" variant="secondary">
                Learn More About Us
                <ArrowRight size={20} />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Impact Areas</h2>
              <h3 className="text-4xl font-display font-bold text-navy">Our Ongoing Campaigns</h3>
            </div>
            <Link to="/events" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all group">
              View All Campaigns <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Educate Every Child",
                desc: "Providing school kits and tuition fees for 500+ students in rural areas.",
                img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop",
                raised: "₹4,50,000",
                goal: "₹5,00,000"
              },
              {
                title: "Healthy Village Initiative",
                desc: "Setting up mobile clinics and providing free medical checkups for elders.",
                img: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop",
                raised: "₹2,10,000",
                goal: "₹3,50,000"
              },
              {
                title: "Women Empowerment",
                desc: "Skill training workshops for women to start their own small businesses.",
                img: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=2062&auto=format&fit=crop",
                raised: "₹1,80,000",
                goal: "₹2,50,000"
              }
            ].map((camp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl transition-shadow group"
              >
                <div className="relative overflow-hidden h-64">
                  <img src={camp.img} alt={camp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                    Active
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-navy">{camp.title}</h4>
                    <p className="text-slate-500 text-sm line-clamp-2">{camp.desc}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-primary">Raised: {camp.raised}</span>
                      <span className="text-slate-400">Goal: {camp.goal}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '85%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-primary" 
                      />
                    </div>
                  </div>

                  <Button as={Link} to="/donate" className="w-full" variant="outline">
                    Donate Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Success Stories</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-navy">Words from those we've helped.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: "Global Care changed my life. I can now go to school and dream of becoming a doctor.",
                author: "Ananya Sharma",
                role: "Student Beneficiary"
              },
              {
                text: "The medical camp was a blessing for our village. We finally have access to regular checkups.",
                author: "Rajesh Kumar",
                role: "Village Head"
              },
              {
                text: "Volunteering here has given me a new perspective on life. The impact is real and visible.",
                author: "Sarah Jones",
                role: "International Volunteer"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[40px] bg-slate-50 relative group hover:bg-navy transition-colors duration-500"
              >
                <Heart size={40} className="text-primary mb-6 group-hover:scale-110 transition-transform" fill="currentColor" />
                <p className="text-lg text-slate-600 group-hover:text-slate-300 italic mb-8">"{item.text}"</p>
                <div>
                  <h4 className="text-navy font-bold group-hover:text-white">{item.author}</h4>
                  <p className="text-primary text-sm font-medium">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10 text-center space-y-10">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              Ready to make an <span className="text-primary">Impact?</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Your small contribution can create a big change in someone's life. Join our mission today.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button as={Link} to="/donate" className="px-10 py-5 text-xl">
              Donate Now
            </Button>
            <Button as={Link} to="/volunteer" variant="outline" className="px-10 py-5 text-xl border-white text-white hover:bg-white hover:text-navy">
              Become a Volunteer
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
