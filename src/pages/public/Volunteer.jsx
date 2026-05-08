import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Heart, Globe, Send, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import { toast } from 'react-hot-toast';

const Volunteer = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Application submitted successfully!');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6 max-w-lg"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-4xl font-display font-bold text-navy">Welcome to the Family!</h2>
          <p className="text-slate-500">Thank you for applying to be a volunteer. Our team will review your application and get in touch with you within 2-3 business days.</p>
          <Button as="a" href="/" className="px-12">Return Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 -skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-white/80 font-bold uppercase tracking-[0.2em] text-sm">Join Our Mission</h2>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Be the Change You Want to See.
            </h1>
            <p className="text-xl text-white/80">
              Your time and skills can transform lives. Join our network of 5,000+ volunteers making a difference every day.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="section-padding -mt-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Info Side */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-[40px] p-8 shadow-xl border border-slate-100 space-y-8">
                <h3 className="text-2xl font-bold text-navy">Why Volunteer with Us?</h3>
                <div className="space-y-6">
                  {[
                    { icon: Heart, title: "Social Impact", desc: "Directly contribute to the betterment of underserved communities." },
                    { icon: BookOpen, title: "Skill Development", desc: "Learn new skills and gain valuable experience in social work." },
                    { icon: Globe, title: "Global Network", desc: "Connect with like-minded individuals from around the world." },
                    { icon: Users, title: "Mentorship", desc: "Get guidance from experienced social workers and leaders." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <item.icon size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">{item.title}</h4>
                        <p className="text-slate-500 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-navy rounded-[40px] p-10 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                <h4 className="text-2xl font-bold mb-4 relative z-10">Have Questions?</h4>
                <p className="text-slate-400 mb-6 relative z-10">Contact our volunteer coordinator for more information.</p>
                <a href="mailto:volunteer@globalcare.org" className="text-primary font-bold flex items-center gap-2 group relative z-10">
                  volunteer@globalcare.org <Send size={18} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-7 bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-navy">Volunteer Application</h3>
                  <p className="text-slate-500 text-sm">Please fill out the form below and we'll get back to you soon.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">First Name</label>
                    <input required type="text" placeholder="John" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Last Name</label>
                    <input required type="text" placeholder="Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Phone Number</label>
                    <input required type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Preferred Area of Work</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 focus:outline-none focus:border-primary">
                      <option>Education</option>
                      <option>Health</option>
                      <option>Environment</option>
                      <option>Women Empowerment</option>
                      <option>Digital Literacy</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Availability</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {['Weekdays', 'Weekends', 'Evenings', 'Remote'].map((time) => (
                      <label key={time} className="flex items-center gap-2 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 cursor-pointer hover:border-primary transition-colors">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary" />
                        <span className="text-sm text-navy">{time}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Why do you want to join us?</label>
                  <textarea rows={4} placeholder="Tell us about your motivation..." className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary resize-none"></textarea>
                </div>

                <Button type="submit" className="w-full py-4 text-lg">
                  Submit Application
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
