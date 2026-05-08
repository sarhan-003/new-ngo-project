import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, CreditCard, Smartphone, CheckCircle2, QrCode } from 'lucide-react';
import Button from '../../components/ui/Button';

const Donate = () => {
  const [amount, setAmount] = useState('1000');
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const presets = ['500', '1000', '2500', '5000', '10000'];

  const handleNext = () => setStep(2);
  const handlePrev = () => setStep(1);
  const handlePay = () => setStep(3);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="bg-navy text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 rounded-bl-[200px]" />
        <div className="container-custom relative z-10 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6"
          >
            <Heart size={40} fill="currentColor" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-display font-bold">Every Contribution <span className="text-primary">Counts</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Your donation provides food, education, and healthcare to those who need it most.</p>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="section-padding -mt-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Form */}
            <div className="lg:col-span-8 bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-slate-100">
              {/* Stepper */}
              <div className="flex items-center justify-between mb-12 relative max-w-md mx-auto">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {step > s ? <CheckCircle2 size={20} /> : s}
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-widest ${
                      step >= s ? 'text-navy' : 'text-slate-400'
                    }`}>
                      {s === 1 ? 'Amount' : s === 2 ? 'Details' : 'Success'}
                    </span>
                  </div>
                ))}
              </div>

              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-navy">Choose an amount</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                      {presets.map((p) => (
                        <button
                          key={p}
                          onClick={() => setAmount(p)}
                          className={`py-4 rounded-2xl font-bold transition-all border-2 ${
                            amount === p ? 'border-primary bg-primary text-white shadow-lg' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-primary/50'
                          }`}
                        >
                          ₹{p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-navy">Or enter a custom amount</h3>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">₹</span>
                      <input
                        type="number"
                        placeholder="Enter amount"
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-6 pl-12 pr-6 text-2xl font-bold focus:outline-none focus:border-primary transition-all"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button className="w-full py-5 text-xl" onClick={handleNext}>
                    Continue to Details
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">Full Name</label>
                      <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">Email Address</label>
                      <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">Phone Number</label>
                      <input type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">Pan Number (Optional)</label>
                      <input type="text" placeholder="ABCDE1234F" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-primary" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-navy">Payment Method</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'upi', icon: Smartphone, label: 'UPI / GPay' },
                        { id: 'card', icon: CreditCard, label: 'Credit/Debit Card' },
                        { id: 'qr', icon: QrCode, label: 'Scan QR' }
                      ].map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === method.id ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-500'
                          }`}
                        >
                          <method.icon size={24} />
                          <span className="font-bold text-sm">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" className="w-full" onClick={handlePrev}>Back</Button>
                    <Button className="w-full" onClick={handlePay}>Donate ₹{amount}</Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-navy">Donation Successful!</h3>
                    <p className="text-slate-500">Thank you for your generous contribution of ₹{amount}.</p>
                  </div>
                  <p className="text-sm text-slate-400">A receipt has been sent to your email address. Your contribution is eligible for tax deduction under Section 80G.</p>
                  <Button as="a" href="/" className="px-12">Return Home</Button>
                </motion.div>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-primary rounded-[32px] p-8 text-white space-y-6">
                <ShieldCheck size={48} />
                <h4 className="text-2xl font-bold">100% Safe & Secure</h4>
                <p className="text-white/80 text-sm leading-relaxed">
                  Your donation is handled through encrypted payment gateways. We do not store your card or bank details.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 size={16} /> 80G Tax Benefit
                  </li>
                  <li className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 size={16} /> Instant Receipt
                  </li>
                  <li className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 size={16} /> Regular Impact Updates
                  </li>
                </ul>
              </div>

              <div className="bg-navy rounded-[32px] p-8 text-white space-y-6">
                <h4 className="text-xl font-bold">Where does your money go?</h4>
                <div className="space-y-4">
                  {[
                    { label: 'Program Implementation', value: '85%' },
                    { label: 'Fundraising', value: '10%' },
                    { label: 'Administration', value: '5%' }
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                        <span>{item.label}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: item.value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
