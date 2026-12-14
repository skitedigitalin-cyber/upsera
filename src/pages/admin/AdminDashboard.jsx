import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, TrendingUp, IndianRupee, ArrowRight, UserPlus, FileText } from 'lucide-react';
import api from '../../api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalLeads: 0,
    activeLeads: 0,
    students: 0,
    dropped: 0
  });
  const [finance, setFinance] = useState({ totalIncome: 0, profit: 0 });
  const [recentLeads, setRecentLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [leadsRes, financeRes] = await Promise.all([
          api.get('/leads'),
          api.get('/accounts/summary')
        ]);

        const leads = leadsRes.data || [];
        
        // Calculate Stats
        const studentsCount = leads.filter(l => l.leadStage === 'Enrolled').length;
        const droppedCount = leads.filter(l => l.leadStage === 'Dropped').length;
        const activeCount = leads.length - studentsCount - droppedCount;

        setStats({
          totalStudents: studentsCount,
          totalPureLeads: leads.length,
          activeLeads: activeCount,
          convertedStudents: studentsCount,
          dropped: droppedCount
        });

        // Set Recent Leads (last 5, sorted by latest)
        const sortedLeads = [...leads].sort((a, b) => new Date(b.createdAt || Date.now()) - new Date(a.createdAt || Date.now()));
        setRecentLeads(sortedLeads.slice(0, 5));

        // Finance
        setFinance(financeRes.data);

      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return <div className="flex h-full items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">{new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Metric Cards Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-50 rounded-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Total Students</p>
              <h3 className="text-3xl font-black text-gray-900">{stats.totalStudents}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <GraduationCap size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-50 rounded-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Active Leads</p>
              <h3 className="text-3xl font-black text-gray-900">{stats.activeLeads}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Users size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-50 rounded-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Total Revenue</p>
              <h3 className="text-3xl font-black text-gray-900">₹{finance.totalIncome.toLocaleString()}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        <div className="bg-brand p-6 rounded-2xl shadow-lg shadow-brand/20 flex flex-col gap-4 relative overflow-hidden group text-white">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-300 mb-1">Net Profit</p>
              <h3 className="text-3xl font-black">₹{finance.profit.toLocaleString()}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/20 text-white flex items-center justify-center">
              <IndianRupee size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Actions & Charts */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button onClick={() => navigate('/admin/leads')} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-brand hover:bg-brand/5 transition-colors group">
                <div className="flex items-center gap-3 text-gray-700 group-hover:text-brand font-semibold">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 group-hover:bg-brand/10 flex items-center justify-center"><UserPlus size={20} /></div>
                  Add New Lead
                </div>
                <ArrowRight size={18} className="text-gray-400 group-hover:text-brand" />
              </button>
              
              <button onClick={() => navigate('/admin/receipts')} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-brand hover:bg-brand/5 transition-colors group">
                <div className="flex items-center gap-3 text-gray-700 group-hover:text-brand font-semibold">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 group-hover:bg-brand/10 flex items-center justify-center"><FileText size={20} /></div>
                  Generate Receipt
                </div>
                <ArrowRight size={18} className="text-gray-400 group-hover:text-brand" />
              </button>

              <button onClick={() => navigate('/admin/students')} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-brand hover:bg-brand/5 transition-colors group">
                <div className="flex items-center gap-3 text-gray-700 group-hover:text-brand font-semibold">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 group-hover:bg-brand/10 flex items-center justify-center"><GraduationCap size={20} /></div>
                  Manage Students
                </div>
                <ArrowRight size={18} className="text-gray-400 group-hover:text-brand" />
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-gray-800">Lead Conversion</h3>
             </div>
             <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Converted to Student</span><span className="font-bold text-gray-800">{stats.convertedStudents}</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full" style={{width: `${stats.totalPureLeads > 0 ? (stats.convertedStudents/stats.totalPureLeads)*100 : 0}%`}}></div></div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Active Pipeline</span><span className="font-bold text-gray-800">{stats.activeLeads}</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-brand h-2 rounded-full" style={{width: `${stats.totalPureLeads > 0 ? (stats.activeLeads/stats.totalPureLeads)*100 : 0}%`}}></div></div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Dropped Leads</span><span className="font-bold text-gray-800">{stats.dropped}</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-red-500 h-2 rounded-full" style={{width: `${stats.totalPureLeads > 0 ? (stats.dropped/stats.totalPureLeads)*100 : 0}%`}}></div></div>
               </div>
             </div>
          </div>
        </div>

        {/* Recent Leads Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-fit">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Recently Added Leads & Students</h3>
            <button onClick={() => navigate('/admin/leads')} className="text-sm font-semibold text-brand hover:underline">View All</button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-gray-100 bg-gray-50/50">
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Course</th>
                  <th className="p-4 font-semibold">Stage</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.length === 0 ? (
                  <tr><td colSpan="3" className="p-8 text-center text-gray-400">No recent records found.</td></tr>
                ) : (
                  recentLeads.map(lead => (
                    <tr key={lead._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="p-4 font-bold text-gray-800">{lead.name}</td>
                      <td className="p-4 text-sm text-gray-600">{lead.courseInterested}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                          lead.leadStage === 'Enrolled' ? 'bg-green-100 text-green-700' :
                          lead.leadStage === 'Dropped' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {lead.leadStage}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
