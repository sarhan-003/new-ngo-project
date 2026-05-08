import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, UserCheck, UserX, Clock, MapPin, Mail, Phone, MoreHorizontal } from 'lucide-react';
import Button from '../../components/ui/Button';

const VolunteerManager = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const volunteers = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "+1 234 567 890", area: "Education", status: "pending", date: "2024-05-08" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "+1 345 678 901", area: "Health", status: "approved", date: "2024-05-07" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", phone: "+1 456 789 012", area: "Environment", status: "pending", date: "2024-05-06" },
    { id: 4, name: "Diana Prince", email: "diana@example.com", phone: "+1 567 890 123", area: "Women Empowerment", status: "approved", date: "2024-05-05" },
  ];

  const filteredVolunteers = volunteers.filter(v => v.status === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-navy text-display">Volunteer Management</h2>
          <p className="text-slate-500">Review and manage volunteer applications and roles.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
          {['pending', 'approved', 'rejected'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
                activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-navy'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVolunteers.map((v) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-navy text-2xl font-bold group-hover:bg-primary group-hover:text-white transition-all">
                {v.name[0]}
              </div>
              <button className="p-2 text-slate-400 hover:text-navy transition-colors"><MoreHorizontal size={20} /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-bold text-navy">{v.name}</h4>
                <p className="text-primary text-sm font-bold">{v.area}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Mail size={16} /> {v.email}
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Phone size={16} /> {v.phone}
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-xs">
                  <Clock size={16} /> Applied on {v.date}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 flex gap-3">
                {v.status === 'pending' ? (
                  <>
                    <button className="flex-grow py-2.5 bg-green-500 text-white rounded-xl text-xs font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                      <UserCheck size={16} /> Approve
                    </button>
                    <button className="px-4 py-2.5 bg-rose-50 text-rose-500 rounded-xl text-xs font-bold hover:bg-rose-100 transition-colors">
                      Reject
                    </button>
                  </>
                ) : (
                  <button className="w-full py-2.5 bg-slate-50 text-navy rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors">
                    View Full Profile
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredVolunteers.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[40px] border border-slate-100 border-dashed">
          <p className="text-slate-400 font-medium">No {activeTab} volunteers at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default VolunteerManager;
