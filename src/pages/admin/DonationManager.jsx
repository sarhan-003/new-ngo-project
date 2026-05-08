import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, Filter, User, Heart, Calendar, IndianRupee, Mail, MoreVertical } from 'lucide-react';
import Button from '../../components/ui/Button';

const DonationManager = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const donors = [
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", amount: 5000, date: "2024-05-08", campaign: "Educate Every Child", method: "UPI" },
    { id: 2, name: "Priya Gupta", email: "priya@example.com", amount: 1200, date: "2024-05-08", campaign: "Healthy Village", method: "Card" },
    { id: 3, name: "Anil Kapoor", email: "anil@example.com", amount: 10000, date: "2024-05-07", campaign: "Women Empowerment", method: "UPI" },
    { id: 4, name: "Sneha Reddy", email: "sneha@example.com", amount: 2500, date: "2024-05-06", campaign: "Clean Ocean Drive", method: "QR" },
    { id: 5, name: "Vikram Singh", email: "vikram@example.com", amount: 50000, date: "2024-05-05", campaign: "General Fund", method: "Bank Transfer" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-navy text-display">Donation Management</h2>
          <p className="text-slate-500">View and manage all contributions to the Global Care Foundation.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="flex items-center gap-2 bg-white">
            <Download size={20} />
            Export Data
          </Button>
          <Button className="flex items-center gap-2">
            <Heart size={20} />
            Manual Entry
          </Button>
        </div>
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Today', value: '₹12,500', change: '+8%', icon: Calendar },
          { label: 'This Month', value: '₹4,12,000', change: '+15%', icon: IndianRupee },
          { label: 'Total Donors', value: '1,245', change: '+22', icon: User },
          { label: 'Recurring', value: '156', change: '+5', icon: Heart }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">{stat.change}</span>
            </div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-xl font-bold text-navy">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search donors or campaigns..." 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-colors text-sm font-bold">
              <Filter size={18} />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Donor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Campaign</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Method</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {donors.map((donor) => (
                <tr key={donor.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-navy font-bold">
                        {donor.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-navy">{donor.name}</p>
                        <p className="text-xs text-slate-400">{donor.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{donor.campaign}</span>
                  </td>
                  <td className="px-6 py-4 font-bold text-green-600">₹{donor.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-slate-500">{donor.method}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{donor.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-navy transition-all">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DonationManager;
