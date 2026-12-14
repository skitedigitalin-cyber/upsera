import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api';
import { PlusCircle, Search, Edit, Eye, Filter, Trash2, Target, Users, TrendingUp, Bell, Clock, ArrowLeft } from 'lucide-react';
import LeadDetailsModal from '../../components/LeadDetailsModal';

const Leads = () => {
  const [activeTab, setActiveTab] = useState('Leads'); // Leads, Qualified, Appointment, Convert, Proposal Message
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState(false);
  
  const [courses, setCourses] = useState([
    { _id: '1', courseName: 'Digital Marketing' },
    { _id: '2', courseName: 'Web Development' }
  ]);
  
  const [selectedCourseDashboard, setSelectedCourseDashboard] = useState(null);
  const [leadSourceFilter, setLeadSourceFilter] = useState('Meta');

  // Course config state
  const [courseConfig, setCourseConfig] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '', phoneNumber: '', whatsappNumber: '', email: '', location: '', degree: '', collegeName: '', yearOfPassing: '', leadSource: 'Meta', courseInterested: 'Digital Marketing'
  });

  useEffect(() => {
    fetchLeads();
  }, [selectedCourseDashboard]);

  const fetchLeads = async () => {
    try {
      const res = await api.get('/leads');
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchConfigForCourse = async (courseName) => {
    try {
      const res = await api.get('/config');
      const conf = res.data.find(c => c.courseName === courseName);
      setCourseConfig(conf ? conf.whatsappTemplate : '');
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === 'Proposal Message' && selectedCourseDashboard) {
      fetchConfigForCourse(selectedCourseDashboard);
    }
  }, [activeTab, selectedCourseDashboard]);

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    try {
      await api.post('/config', { courseName: selectedCourseDashboard, whatsappTemplate: courseConfig });
      alert('Template saved!');
    } catch (err) {
      console.error(err);
    }
  };

  // Alert Sorting Engine
  const isAlertPending = (lead) => {
    // No alerts for enrolled or dropped leads
    if (lead.leadStage === 'Enrolled' || lead.leadStage === 'Dropped') return false;
    
    let alertDate, alertTime;
    if (lead.leadStage === 'Demo Scheduled') {
      alertDate = lead.demoAlertDate; alertTime = lead.demoAlertTime;
    } else if (lead.leadStage === 'Follow-up') {
      alertDate = lead.followupAlertDate; alertTime = lead.followupAlertTime;
    } else {
      alertDate = lead.callbackAlertDate; alertTime = lead.callbackAlertTime;
    }

    if (!alertDate || !alertTime) return false;
    
    const [hours, minutes] = alertTime.split(':');
    const alertDateTime = new Date(alertDate);
    alertDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    return new Date() >= alertDateTime;
  };

  const sourceLeads = useMemo(() => {
    return leads.filter(l => l.leadSource === leadSourceFilter);
  }, [leads, leadSourceFilter]);

  const sortedLeads = useMemo(() => {
    return [...sourceLeads].sort((a, b) => {
      const aPending = isAlertPending(a);
      const bPending = isAlertPending(b);
      if (aPending && !bPending) return -1;
      if (!aPending && bPending) return 1;
      return new Date(b.date) - new Date(a.date);
    });
  }, [sourceLeads]);

  const handleCreateLead = async (e) => {
    e.preventDefault();
    if (!formData.courseInterested) return alert("Please select a course or add one first.");
    try {
      await api.post('/leads', { ...formData, leadSource: leadSourceFilter });
      setNewLeadForm(false);
      setFormData({ name: '', phoneNumber: '', whatsappNumber: '', email: '', location: '', degree: '', collegeName: '', yearOfPassing: '', leadSource: leadSourceFilter, courseInterested: courses[0]?.courseName || '' });
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  // KPI Calculations
  const enrolledLeads = sourceLeads.filter(l => l.leadStage === 'Enrolled').length;
  const closureRate = sourceLeads.length > 0 ? Math.round((enrolledLeads / sourceLeads.length) * 100) : 0;

  // Reminders Calculations
  const today = new Date();
  today.setHours(0,0,0,0);
  
  let todayTasks = 0;
  let overdueTasks = 0;

  sourceLeads.forEach(l => {
    // Exclude converted and dropped leads from reminders
    if (l.leadStage === 'Enrolled' || l.leadStage === 'Dropped') return;

    let ad = l.leadStage === 'Demo Scheduled' ? l.demoAlertDate : (l.leadStage === 'Follow-up' ? l.followupAlertDate : l.callbackAlertDate);
    if (ad) {
      const alertD = new Date(ad);
      alertD.setHours(0,0,0,0);
      if (alertD.getTime() === today.getTime()) todayTasks++;
      if (alertD.getTime() < today.getTime()) overdueTasks++;
    }
  });

  const renderDashboard = () => {
    return (
      <div className="space-y-8 animate-in fade-in duration-300">
        <div className="flex justify-between items-center mb-6">
           <div>
             <h1 className="text-2xl text-gray-800 font-black tracking-tight">Upsera Pipeline</h1>
             <p className="text-sm text-gray-500 mt-1">Manage and track your student enrollments</p>
           </div>
           
           {/* Lead Source Toggle */}
           <div className="flex bg-gray-100 p-1 rounded-xl">
             <button onClick={() => setLeadSourceFilter('Meta')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${leadSourceFilter === 'Meta' ? 'bg-white text-brand shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Meta Leads</button>
             <button onClick={() => setLeadSourceFilter('Cold')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${leadSourceFilter === 'Cold' ? 'bg-white text-brand shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Cold Leads</button>
           </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-6">
             <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center"><Target size={24}/></div> 
             <div><div className="text-sm font-bold text-gray-500 tracking-wider">MONTHLY GOAL</div><div className="text-3xl font-black text-gray-800">{enrolledLeads} / 50</div></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-6">
             <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center"><Users size={24}/></div> 
             <div><div className="text-sm font-bold text-gray-500 tracking-wider">TOTAL LEADS</div><div className="text-3xl font-black text-gray-800">{sourceLeads.length}</div></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-6">
             <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center"><TrendingUp size={24}/></div> 
             <div><div className="text-sm font-bold text-gray-500 tracking-wider">CLOSURE RATE</div><div className="text-3xl font-black text-gray-800">{closureRate}%</div></div>
          </div>
        </div>

        {/* Reminders */}
        <div>
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-brand rounded"></span> Reminders</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center"><Bell size={18} className="text-brand"/></div>
                   <div><div className="text-xs text-gray-500">Today's Tasks</div><div className="font-bold text-gray-800">Scheduled Follow-ups</div></div>
                </div>
                <div className="text-xl font-black text-gray-800 bg-gray-100 px-4 py-1 rounded-full">{todayTasks}</div>
             </div>
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center"><Clock size={18} className="text-red-500"/></div>
                   <div><div className="text-xs text-gray-500">Overdue</div><div className="font-bold text-gray-800">Missed Follow-ups</div></div>
                </div>
                <div className="text-xl font-black text-gray-800 bg-gray-100 px-4 py-1 rounded-full">{overdueTasks}</div>
             </div>
          </div>
        </div>

        {/* Course Segmentation */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2"><span className="w-1 h-5 bg-brand rounded"></span> Course Categories</h3>
            <button onClick={()=>setNewLeadForm(true)} className="bg-brand text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-md hover:bg-brand-light transition-colors flex items-center gap-2">
              <PlusCircle size={16}/> New Lead
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {courses.map(course => {
                  const courseLeadCount = sourceLeads.filter(l => l.courseInterested === course.courseName).length;
                  const hasAlerts = sourceLeads.some(l => l.courseInterested === course.courseName && isAlertPending(l));
                  
                  return (
                    <div 
                      key={course._id} 
                      onClick={()=>setSelectedCourseDashboard(course.courseName)} 
                      className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between font-bold text-gray-700 hover:shadow-md cursor-pointer hover:border-brand/30 transition-all group relative"
                    >
                       {hasAlerts && (
                         <div className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 bg-red-500 text-white rounded-full shadow-md border-2 border-white animate-pulse">
                            <Bell size={14} />
                         </div>
                       )}
                       <span className="text-lg">{course.courseName}</span>
                       <span className="bg-brand/10 text-brand px-3 py-1 rounded-full text-sm group-hover:bg-brand group-hover:text-white transition-colors">
                         {courseLeadCount} Leads
                       </span>
                    </div>
                  );
               })}
          </div>
        </div>

      </div>
    );
  };

  const [visibleBoardCount, setVisibleBoardCount] = useState({
    'Lead': 15,
    'Callback': 15,
    'NotAttend': 15,
    'Rejected': 15
  });

  const renderKanban = () => {
    // Only leads for the selected course
    const courseLeads = sortedLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Lead');
    
    const columns = [
      { id: 'Lead', title: 'New Leads', filter: (l) => l.callStatus === 'New' },
      { id: 'Callback', title: 'Callback Needed', filter: (l) => l.callStatus.includes('Callback') },
      { id: 'NotAttend', title: 'Not Attended', filter: (l) => l.callStatus === 'Not Attend' },
      { id: 'Rejected', title: 'Dropped', filter: (l) => l.callStatus === 'Dropped' },
    ];

    return (
      <div className="flex gap-4 overflow-x-auto h-full pb-4 items-start">
        {columns.map(col => {
          const colLeads = courseLeads.filter(col.filter);
          const visibleCount = visibleBoardCount[col.id];
          const displayedLeads = colLeads.slice(0, visibleCount);

          return (
            <div key={col.id} className="min-w-[300px] w-[300px] bg-gray-50 border border-gray-100 rounded-xl flex-shrink-0 flex flex-col h-full max-h-full overflow-hidden shadow-sm p-4">
              <div className="font-bold text-gray-700 mb-4 flex justify-between items-center">
                <span className="text-lg">{col.title}</span>
                <span className="bg-white border border-gray-200 px-2 py-0.5 rounded-full text-xs shadow-sm">{colLeads.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 pb-4">
                {displayedLeads.length === 0 ? (
                  <div className="text-center text-gray-400 text-sm mt-8">No leads</div>
                ) : (
                  displayedLeads.map(lead => (
                    <div 
                      key={lead._id} 
                      onClick={() => { setSelectedLead(lead); setIsModalOpen(true); }}
                      className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow relative"
                    >
                      {isAlertPending(lead) && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded-md shadow-sm animate-pulse">
                          <Bell size={12} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Due</span>
                        </div>
                      )}
                      <div className="font-bold text-gray-800 text-sm mb-1 max-w-[65%] truncate">{lead.name}</div>
                      <div className="text-xs text-gray-500 mb-3">{lead.phoneNumber}</div>
                      <div className="text-[10px] font-semibold text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded">
                        {lead.callStatus}
                      </div>
                    </div>
                  ))
                )}
                
                {colLeads.length > visibleCount && (
                  <button 
                    onClick={() => setVisibleBoardCount(prev => ({...prev, [col.id]: prev[col.id] + 15}))}
                    className="w-full py-2 mt-4 text-sm font-bold text-brand bg-brand/10 rounded-lg hover:bg-brand/20 transition-colors"
                  >
                    Load More
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const [visibleTableCount, setVisibleTableCount] = useState(15);

  // Reset table count when stage changes
  useEffect(() => {
    setVisibleTableCount(15);
  }, [activeTab]);

  const renderTable = (stage) => {
    let dbStage = '';
    if(stage === 'Qualified') dbStage = 'Demo Scheduled';
    if(stage === 'Appointment') dbStage = 'Follow-up';
    if(stage === 'Convert') dbStage = 'Enrolled';
    if(stage === 'Dropped') dbStage = 'Dropped';

    const stageLeads = sortedLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === dbStage);
    const displayedLeads = stageLeads.slice(0, visibleTableCount);
    
    return (
      <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Phone</th>
                <th className="p-4 font-semibold">Added Date</th>
                <th className="p-4 font-semibold">Details (Notes)</th>
                <th className="p-4 font-semibold">Current Status</th>
              </tr>
            </thead>
            <tbody>
              {displayedLeads.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-400">No leads found in this stage.</td></tr>
              ) : displayedLeads.map(lead => (
                <tr 
                  key={lead._id} 
                  onClick={() => { setSelectedLead(lead); setIsModalOpen(true); }}
                  className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer relative"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {isAlertPending(lead) && (
                        <div className="flex items-center justify-center w-6 h-6 bg-red-100 rounded-full shrink-0">
                          <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
                        </div>
                      )}
                      <span className="font-bold text-gray-800">{lead.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{lead.phoneNumber}</td>
                  <td className="p-4 text-sm text-gray-600">{new Date(lead.date).toLocaleDateString()}</td>
                  <td className="p-4 text-sm text-gray-500 max-w-[200px] truncate" title={dbStage === 'Dropped' ? `Dropped from ${lead.droppedFromStage || 'Unknown'}: ${lead.dropReason || ''}` : ''}>
                    {dbStage === 'Demo Scheduled' ? lead.demoNotes : (dbStage === 'Follow-up' ? lead.followupNotes : (dbStage === 'Dropped' ? `[From ${lead.droppedFromStage || 'Unknown'}] ${lead.dropReason || ''}` : ''))}
                  </td>
                  <td className="p-4 text-sm font-semibold text-gray-700">{lead.callStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {stageLeads.length > visibleTableCount && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-center">
            <button 
              onClick={() => setVisibleTableCount(prev => prev + 15)}
              className="px-6 py-2 text-sm font-bold text-brand bg-white border border-brand/20 rounded-lg hover:bg-brand hover:text-white transition-colors shadow-sm"
            >
              Load More ({stageLeads.length - visibleTableCount} remaining)
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderProposalMessage = () => {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-3xl">
        <h3 className="text-xl font-bold mb-6 text-gray-800">Proposal Message Template</h3>
        <p className="text-sm text-gray-500 mb-6">This message will be sent when you click "Send Details" on a lead for {selectedCourseDashboard}.</p>
        <form onSubmit={handleSaveConfig} className="space-y-4">
          <textarea
            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-brand min-h-[200px]"
            placeholder="Type your WhatsApp template here..."
            value={courseConfig}
            onChange={(e) => setCourseConfig(e.target.value)}
          ></textarea>
          <button type="submit" className="bg-brand text-white font-bold px-8 py-3 rounded-xl hover:bg-brand-light transition-colors">
            Save Template
          </button>
        </form>
      </div>
    );
  };

  const renderPipeline = () => {
    const tabs = [
      { 
        id: 'Leads', label: 'Leads', 
        count: sourceLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Lead').length,
        hasAlert: sourceLeads.some(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Lead' && isAlertPending(l))
      },
      { 
        id: 'Qualified', label: 'Qualified', 
        count: sourceLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Demo Scheduled').length,
        hasAlert: sourceLeads.some(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Demo Scheduled' && isAlertPending(l))
      },
      { 
        id: 'Appointment', label: 'Appointment', 
        count: sourceLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Follow-up').length,
        hasAlert: sourceLeads.some(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Follow-up' && isAlertPending(l))
      },
      { 
        id: 'Convert', label: 'Convert', 
        count: sourceLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Enrolled').length,
        hasAlert: false
      },
      { 
        id: 'Dropped', label: 'Dropped', 
        count: sourceLeads.filter(l => l.courseInterested === selectedCourseDashboard && l.leadStage === 'Dropped').length,
        hasAlert: false
      },
      { id: 'Proposal Message', label: 'Proposal Message', count: null, hasAlert: false }
    ];

    return (
      <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-300">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setSelectedCourseDashboard(null)} className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 font-bold text-gray-600 hover:bg-gray-100 transition-colors">
            <ArrowLeft size={16}/> Back
          </button>
          <h2 className="text-2xl font-black text-gray-900">{leadSourceFilter} Leads - {selectedCourseDashboard} Pipeline</h2>
        </div>

        <div className="flex border-b border-gray-200 mb-6 overflow-x-auto shrink-0 gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 font-bold text-sm whitespace-nowrap flex items-center gap-2 relative ${activeTab === tab.id ? 'text-brand border-b-2 border-brand' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab.label} {tab.count !== null && <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-brand/10 text-brand' : 'bg-gray-100 text-gray-500'}`}>{tab.count}</span>}
              {tab.hasAlert && <span className="absolute top-1 -right-3 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-sm border border-white"></span>}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-hidden">
          {activeTab === 'Leads' && renderKanban()}
          {activeTab === 'Qualified' && renderTable('Qualified')}
          {activeTab === 'Appointment' && renderTable('Appointment')}
          {activeTab === 'Convert' && renderTable('Convert')}
          {activeTab === 'Proposal Message' && renderProposalMessage()}
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50">
      {selectedCourseDashboard ? renderPipeline() : renderDashboard()}

      {/* Add New Lead Modal */}
      {newLeadForm && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Student Lead</h2>
            <form onSubmit={handleCreateLead} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm font-bold text-gray-700">Student Name</label><input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              <div><label className="text-sm font-bold text-gray-700">Phone</label><input required value={formData.phoneNumber} onChange={e=>setFormData({...formData, phoneNumber: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              <div><label className="text-sm font-bold text-gray-700">WhatsApp</label><input value={formData.whatsappNumber} onChange={e=>setFormData({...formData, whatsappNumber: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              <div><label className="text-sm font-bold text-gray-700">Email</label><input type="email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div><label className="text-sm font-bold text-gray-700">Degree / Qual.</label><input placeholder="e.g. B.E, B.Sc" value={formData.degree} onChange={e=>setFormData({...formData, degree: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
                <div><label className="text-sm font-bold text-gray-700">College Name</label><input placeholder="e.g. Anna University" value={formData.collegeName} onChange={e=>setFormData({...formData, collegeName: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
                <div><label className="text-sm font-bold text-gray-700">Year of Passing</label><input placeholder="e.g. 2024" value={formData.yearOfPassing} onChange={e=>setFormData({...formData, yearOfPassing: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              </div>

              <div><label className="text-sm font-bold text-gray-700">Course Interested</label><select required value={formData.courseInterested} onChange={e=>setFormData({...formData, courseInterested: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1">{courses.map(c=><option key={c._id} value={c.courseName}>{c.courseName}</option>)}</select></div>
              <div><label className="text-sm font-bold text-gray-700">Location</label><input value={formData.location} onChange={e=>setFormData({...formData, location: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 mt-1"/></div>
              
              <div className="md:col-span-2 flex justify-end gap-4 mt-4">
                <button type="button" onClick={()=>setNewLeadForm(false)} className="px-6 py-3 font-bold text-gray-600 bg-gray-100 rounded-xl">Cancel</button>
                <button type="submit" className="px-6 py-3 font-bold text-white bg-brand rounded-xl hover:bg-brand-light">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal Placeholder */}
      {isModalOpen && selectedLead && (
        <LeadDetailsModal lead={selectedLead} onClose={() => { setIsModalOpen(false); fetchLeads(); }} />
      )}
    </div>
  );
};

export default Leads;
