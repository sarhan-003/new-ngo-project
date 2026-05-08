import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Youtube, HelpCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import { toast } from 'react-hot-toast';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    setSubmitted(true);
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-slate-50 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Contact Us</h2>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-navy leading-tight">
              Let's Start a <span className="text-primary">Conversation.</span>
            </h1>
            <p className="text-xl text-slate-600">
              Have questions or want to collaborate? We'd love to hear from you. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding -mt-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white rounded-[40px] p-10 shadow-xl border border-slate-100 space-y-10">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-navy">Get in Touch</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Mail size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">Email Us</h4>
                        <p className="text-slate-500 text-sm">info@globalcare.org</p>
                        <p className="text-slate-500 text-sm">support@globalcare.org</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Phone size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">Call Us</h4>
                        <p className="text-slate-500 text-sm">+91 98765 43210</p>
                        <p className="text-slate-500 text-sm">Mon-Fri, 9am - 6pm</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">Visit Us</h4>
                        <p className="text-slate-500 text-sm">123 Charity Lane, NGO Plaza,<br />Mumbai, Maharashtra 400001</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 space-y-6">
                  <h4 className="font-bold text-navy">Follow Our Progress</h4>
                  <div className="flex gap-4">
                    {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                      <a key={i} href="#" className="w-11 h-11 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8 bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-navy px-1">Full Name</label>
                    <input required type="text" placeholder="Your name" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-navy px-1">Email Address</label>
                    <input required type="email" placeholder="email@example.com" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-navy px-1">Subject</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm">
                    <option>General Inquiry</option>
                    <option>Donation Question</option>
                    <option>Volunteer Opportunity</option>
                    <option>Partnership Interest</option>
                    <option>Media & PR</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-navy px-1">Your Message</label>
                  <textarea required rows={6} placeholder="How can we help you?" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm resize-none"></textarea>
                </div>

                <Button type="submit" className="w-full py-4 text-lg">
                  Send Message
                  <Send size={20} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle size={32} />
            </div>
            <h2 className="text-4xl font-display font-bold text-navy">Frequently Asked Questions</h2>
            <p className="text-slate-500">Quick answers to common questions about our foundation and how you can help.</p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { q: "Is my donation tax-deductible?", a: "Yes, all donations made to Global Care Foundation are eligible for tax deduction under Section 80G of the Income Tax Act." },
              { q: "How can I volunteer remotely?", a: "We have several digital initiatives like online tutoring, content creation, and administrative support that can be done remotely." },
              { q: "Where does my donation go?", a: "85% of every donation goes directly to program implementation. You can find detailed financial reports in our annual audit." },
              { q: "Can I donate items instead of money?", a: "Absolutely! We accept books, clothes, and medical supplies at our regional collection centers. Contact us for details." }
            ].map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <h4 className="text-lg font-bold text-navy">{faq.q}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-slate-200 mt-10 grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120650.6225577884!2d72.80665799999999!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1715180000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
