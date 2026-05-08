import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  Users, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { Link, useLocation, Routes, Route } from 'react-router-dom';
import ExpenseManager from './ExpenseManager';
import DonationManager from './DonationManager';
import VolunteerManager from './VolunteerManager';
import ContentManager from './ContentManager';

// Placeholder for Admin Sub-pages
const Overview = () => (
  <div className="space-y-8">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 className="text-3xl font-bold text-navy">Welcome back, Admin</h2>
        <p className="text-slate-500">Here's what's happening with your NGO today.</p>
      </div>
      <div className="flex gap-4">
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-navy hover:bg-slate-50 transition-colors">Export Report</button>
        <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors">Generate Receipt</button>
      </div>
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Total Donations', value: '₹12,45,000', change: '+12.5%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Active Volunteers', value: '1,240', change: '+5.2%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Active Campaigns', value: '12', change: '0%', icon: Heart, color: 'text-rose-600', bg: 'bg-rose-100' },
        { label: 'Pending Expenses', value: '₹45,000', change: '-2.4%', icon: Briefcase, color: 'text-amber-600', bg: 'bg-amber-100' }
      ].map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'}`}>
              {stat.change}
            </span>
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            <h4 className="text-2xl font-bold text-navy">{stat.value}</h4>
          </div>
        </div>
      ))}
    </div>

    {/* Recent Activities */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-navy">Donation Trends</h3>
          <div className="flex gap-2">
            {['Week', 'Month', 'Year'].map(t => (
              <button key={t} className="px-3 py-1 text-xs font-bold rounded-lg border border-slate-100 hover:bg-slate-50">{t}</button>
            ))}
          </div>
        </div>
        <div className="h-[300px] flex items-end justify-between gap-2">
          {[40, 70, 45, 90, 65, 80, 50, 85, 60, 75, 40, 95].map((h, i) => (
            <div key={i} className="flex-grow bg-slate-100 rounded-t-lg relative group overflow-hidden">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className="absolute bottom-0 left-0 right-0 bg-primary group-hover:bg-primary-dark transition-colors"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
        </div>
      </div>

      <div className="lg:col-span-4 bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
        <h3 className="text-xl font-bold text-navy mb-8">Recent Donors</h3>
        <div className="space-y-6">
          {[
            { name: "Rahul Sharma", amount: "₹5,000", time: "2 hours ago" },
            { name: "Priya Gupta", amount: "₹1,200", time: "5 hours ago" },
            { name: "International Corp", amount: "₹50,000", time: "1 day ago" },
            { name: "Anonymous", amount: "₹2,500", time: "1 day ago" }
          ].map((donor, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-navy font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                {donor.name[0]}
              </div>
              <div className="flex-grow">
                <h5 className="text-sm font-bold text-navy">{donor.name}</h5>
                <p className="text-xs text-slate-400">{donor.time}</p>
              </div>
              <span className="text-sm font-bold text-green-600">{donor.amount}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-8 py-3 bg-slate-50 hover:bg-slate-100 text-navy font-bold rounded-xl transition-colors text-sm">View All Donors</button>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Donations', path: '/admin/donations', icon: Heart },
    { name: 'Volunteers', path: '/admin/volunteers', icon: Users },
    { name: 'Events & Drives', path: '/admin/events', icon: Calendar },
    { name: 'Expenses', path: '/admin/expenses', icon: Briefcase },
    { name: 'Blog Posts', path: '/admin/blog', icon: FileText },
    { name: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="fixed inset-y-0 left-0 bg-navy text-white z-[60] overflow-hidden flex flex-col pt-20"
      >
        <div className="flex-grow py-8 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${
                location.pathname === item.path ? 'bg-primary text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={24} className="shrink-0" />
              {sidebarOpen && <span className="font-bold text-sm">{item.name}</span>}
              {!sidebarOpen && (
                <div className="absolute left-20 bg-navy text-white px-3 py-1 rounded-md text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                  {item.name}
                </div>
              )}
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors">
            <LogOut size={24} className="shrink-0" />
            {sidebarOpen && <span className="font-bold text-sm">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`flex-grow transition-all duration-300 ${sidebarOpen ? 'ml-[280px]' : 'ml-[80px]'}`}>
        {/* Top Header */}
        <header className="bg-white border-b border-slate-100 sticky top-0 z-40 px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="relative group hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search anything..." 
                  className="bg-slate-50 border border-slate-100 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-all w-64"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
                <Bell size={22} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white" />
              </button>
              <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-navy">Sarah Connor</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Super Admin</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                  SC
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="p-8">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/donations" element={<DonationManager />} />
            <Route path="/volunteers" element={<VolunteerManager />} />
            <Route path="/events" element={<div className="p-20 text-center"><h2 className="text-2xl font-bold">Events Manager Placeholder</h2></div>} />
            <Route path="/expenses" element={<ExpenseManager />} />
            <Route path="/blog" element={<ContentManager />} />
            <Route path="/gallery" element={<ContentManager />} />
            {/* Add more admin routes as needed */}
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
