import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Image as ImageIcon, FileText, Trash2, Edit2, Globe, Eye } from 'lucide-react';
import Button from '../../components/ui/Button';

const ContentManager = () => {
  const [activeTab, setActiveTab] = useState('blog');

  const posts = [
    { id: 1, title: "Why Education Matters", author: "Dr. Sameer", date: "2024-05-01", status: "Published" },
    { id: 2, title: "Health Camp Report", author: "Anjali D.", date: "2024-05-03", status: "Draft" },
  ];

  const gallery = [
    { id: 1, title: "Beach Cleanup", category: "Environment", date: "2024-05-01" },
    { id: 2, title: "School Kit Distribution", category: "Education", date: "2024-05-03" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-navy text-display">Content Management</h2>
          <p className="text-slate-500">Update your blog posts and gallery images.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
          <button
            onClick={() => setActiveTab('blog')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'blog' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-navy'
            }`}
          >
            <FileText size={18} /> Blog Posts
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'gallery' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-navy'
            }`}
          >
            <ImageIcon size={18} /> Gallery
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-navy capitalize">{activeTab} List</h3>
          <Button className="flex items-center gap-2 py-2 px-4 text-sm">
            <Plus size={18} /> Add {activeTab === 'blog' ? 'Post' : 'Image'}
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Title</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">{activeTab === 'blog' ? 'Author' : 'Category'}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {(activeTab === 'blog' ? posts : gallery).map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-bold text-navy">{item.title}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{activeTab === 'blog' ? item.author : item.category}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                      item.status === 'Published' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.status || 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-primary transition-all"><Eye size={16} /></button>
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-navy transition-all"><Edit2 size={16} /></button>
                      <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-rose-500 transition-all"><Trash2 size={16} /></button>
                    </div>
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

export default ContentManager;
