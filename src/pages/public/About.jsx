import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Target, Eye, Heart, Award, Users, ShieldCheck, Zap, Globe } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="relative py-24 bg-navy text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 -skew-x-12 translate-x-1/4" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6"
          >
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">About Our Journey</h2>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              A decade of <span className="text-primary">Dedication</span> and Hope.
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Global Care Foundation was born out of a simple desire to help. Today, we are a global family of changemakers working towards a brighter future for all.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-4xl font-display font-bold text-navy">Our Founding Story</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  In 2010, a group of young professionals decided to spend their weekends teaching children in a nearby slum. What started as a small weekend initiative soon grew into a movement.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  We realized that education alone wasn't enough. Children needed health, families needed stability, and communities needed infrastructure. That's how our holistic approach to social development was formed.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="text-3xl font-bold text-primary">14+</h4>
                  <p className="text-sm font-bold text-navy uppercase tracking-wider">Years Experience</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-bold text-primary">100+</h4>
                  <p className="text-sm font-bold text-navy uppercase tracking-wider">Active Projects</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img src="https://images.unsplash.com/photo-1524062794003-ddbd356a493e?q=80&w=1974&auto=format&fit=crop" alt="Impact" className="rounded-3xl shadow-xl" />
                <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop" alt="Impact" className="rounded-3xl shadow-xl" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?q=80&w=2070&auto=format&fit=crop" alt="Impact" className="rounded-3xl shadow-xl" />
                <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop" alt="Impact" className="rounded-3xl shadow-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Our Core Values</h2>
            <h3 className="text-4xl font-display font-bold text-navy">The principles that guide us.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "We are transparent and accountable in every action we take." },
              { icon: Heart, title: "Compassion", desc: "We lead with empathy and a genuine desire to help others." },
              { icon: Zap, title: "Innovation", desc: "We seek creative solutions to complex social challenges." },
              { icon: Globe, title: "Sustainability", desc: "We focus on long-term impact rather than short-term fixes." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto">
                  <value.icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-navy">{value.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Our Leadership</h2>
            <h3 className="text-4xl font-display font-bold text-navy">Meet the team behind the mission.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Dr. Sameer Patil", role: "Founder & Chairman", img: "https://i.pravatar.cc/300?img=12" },
              { name: "Anjali Deshmukh", role: "Executive Director", img: "https://i.pravatar.cc/300?img=45" },
              { name: "Robert Wilson", role: "Head of Operations", img: "https://i.pravatar.cc/300?img=11" },
              { name: "Meera Reddy", role: "Community Relations", img: "https://i.pravatar.cc/300?img=32" }
            ].map((member, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="space-y-4 group"
              >
                <div className="relative overflow-hidden rounded-[40px] aspect-[4/5]">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-navy">{member.name}</h4>
                  <p className="text-primary text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Our Progress</h2>
            <h3 className="text-4xl font-display font-bold text-navy mt-2">The Timeline of Growth</h3>
          </div>

          <div className="max-w-4xl mx-auto relative space-y-12 after:absolute after:top-0 after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:bg-slate-200">
            {[
              { year: "2010", title: "The Humble Beginning", desc: "Started with 10 volunteers and 50 students." },
              { year: "2014", title: "Formal Foundation", desc: "Officially registered as Global Care Foundation." },
              { year: "2018", title: "Nationwide Reach", desc: "Expanded operations to 15 states across India." },
              { year: "2023", title: "Digital Innovation", desc: "Launched our first app-based volunteer network." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className="w-[45%] p-8 bg-white rounded-3xl shadow-md space-y-2">
                  <span className="text-primary font-extrabold text-2xl">{item.year}</span>
                  <h4 className="text-xl font-bold text-navy">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full border-4 border-white z-10" />
                <div className="w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
