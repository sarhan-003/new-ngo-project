import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Users, Heart, Globe, Award } from 'lucide-react';
import { useState, useEffect } from 'react';

const StatCard = ({ icon: Icon, value, label, index }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / target));
    
    const timer = setInterval(() => {
      start += Math.ceil(target / 100);
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="glass-card p-8 text-center flex flex-col items-center gap-4 group hover:bg-primary transition-all duration-500"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-white group-hover:text-primary transition-colors">
        <Icon size={32} />
      </div>
      <div>
        <h3 className="text-4xl font-display font-extrabold text-navy group-hover:text-white transition-colors">
          {count}{value.includes('+') ? '+' : ''}
        </h3>
        <p className="text-slate-500 font-medium group-hover:text-white/80 transition-colors uppercase tracking-wider text-xs mt-1">
          {label}
        </p>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, value: '5000+', label: t('stats.volunteers') },
    { icon: Heart, value: '12000+', label: t('stats.impact') },
    { icon: Globe, value: '50+', label: t('stats.projects') },
    { icon: Award, value: '25+', label: 'Awards Won' }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
