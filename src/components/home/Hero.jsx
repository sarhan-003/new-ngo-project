import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Heart, Users, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 overflow-hidden bg-slate-50">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-bl-[100px] -z-10 animate-fade-in" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-navy/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100 text-primary font-bold text-sm">
            <Sparkles size={16} />
            <span>Empowering 10,000+ Lives</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-navy leading-[1.1]">
            {t('hero.title')}
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button as={Link} to="/donate" className="px-8 py-4 text-lg">
              {t('hero.cta_donate')}
              <Heart size={20} fill="currentColor" />
            </Button>
            <Button as={Link} to="/volunteer" variant="outline" className="px-8 py-4 text-lg">
              {t('hero.cta_volunteer')}
              <Users size={20} />
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-primary flex items-center justify-center text-white text-xs font-bold">
                +2k
              </div>
            </div>
            <div className="text-sm">
              <p className="text-navy font-bold">Joined this month</p>
              <p className="text-slate-500">Become a part of our family</p>
            </div>
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop" 
              alt="NGO Impact" 
              className="w-full h-auto object-cover aspect-[4/5] lg:aspect-square"
            />
            {/* Overlay Info Card */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-6 left-6 right-6 glass-card p-6 flex items-center justify-between"
            >
              <div>
                <p className="text-primary font-bold text-sm uppercase tracking-wider">Latest Project</p>
                <h4 className="text-navy text-xl">Clean Water for Villages</h4>
              </div>
              <Link to="/events" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors">
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>

          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-orange-400/20 rounded-3xl blur-xl" 
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-navy/10 rounded-full blur-2xl" 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
