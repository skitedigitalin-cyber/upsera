import api from '../../api';
import { API_BASE } from '../../api';
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom"; 
import {
  Target, Users, TrendingUp, Plus, X, ArrowLeft, Bell, History, 
  MousePointer2, Snowflake, Upload, Download
} from "lucide-react";
import "./AdminLeadsDashboard.css"; 
import { toast } from "react-toastify";
import * as XLSX from 'xlsx';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminLeadsDashboard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [admin, setAdmin] = useState(null);
  const [activeCategory, setActiveCategory] = useState(localStorage.getItem('adminActiveCategory') || null); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allLeads, setAllLeads] = useState([]); 

  useEffect(() => {
    if (activeCategory) {
      localStorage.setItem('adminActiveCategory', activeCategory);
    } else {
      localStorage.removeItem('adminActiveCategory');
    }
  }, [activeCategory]);
  const [filteredLeads, setFilteredLeads] = useState([]); 
  
  const [conversionRate, setConversionRate] = useState(0);
  const [closedCount, setClosedCount] = useState(0);
  const TARGET_GOAL = 50; 

  const [todayCount, setTodayCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);

  const courseOptions = [
    "Web Development", "SEO", "Paid Campaigns", "Personal Branding", "Full Digital Marketing"
  ];

  const [formData, setFormData] = useState({
    date: "", name: "", email: "",
    location: "", phoneNumber: "", whatsappNumber: "",
    courseInterested: "Web Development", studentRequirement: "", location: ""
  });

  const storedUser = JSON.parse(
    localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || '{}'
  );
  const isManager = storedUser?.role?.toLowerCase() === 'manager';
  
  const handleBack = () => {
    if (activeCategory) {
        setActiveCategory(null);
    } else {
        isManager ? navigate('/manager-dashboard') : navigate('/admin/leads');
    }
  };

  useEffect(() => {
    const storedAdmin = localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null;
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
      fetchLeads();
    } else {
      navigate("/");
    }
  }, [navigate]);

  const fetchLeads = () => {
    api.get('/leads')
        .then((res) => (res.data))
        .then((data) => {
          const validLeads = Array.isArray(data) ? data : [];
          setAllLeads(validLeads);
        });
  };

  useEffect(() => {
    if (activeCategory) {
        const filtered = allLeads.filter(l => 
            activeCategory === 'Meta' 
            ? (l.leadSource === 'Meta' || !l.leadSource) 
            : (l.leadSource === 'Cold')
        );
        setFilteredLeads(filtered);
        calculateStats(filtered);
        calculateFollowups(filtered);
    }
  }, [activeCategory, allLeads]);

  const calculateStats = (data) => {
    const closed = data.filter(l => l.closing === "Yes").length;
    setClosedCount(closed);
    const rate = data.length > 0 ? (closed / data.length) * 100 : 0;
    setConversionRate(rate.toFixed(0));
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const calculateFollowups = (data) => {
    const todayStr = new Date().toLocaleDateString('en-CA');
    
    const todayLeads = data.filter(l => 
      (l.leadStage === 'Follow-up' && l.followupAlertDate === todayStr) ||
      (l.leadStage === 'Demo Scheduled' && l.demoAlertDate === todayStr) ||
      (l.leadStage === 'Lead' && l.callbackAlertDate === todayStr)
    );
    
    const overdueLeads = data.filter(l => 
      (l.leadStage === 'Follow-up' && l.followupAlertDate && l.followupAlertDate < todayStr) ||
      (l.leadStage === 'Demo Scheduled' && l.demoAlertDate && l.demoAlertDate < todayStr) ||
      (l.leadStage === 'Lead' && l.callbackAlertDate && l.callbackAlertDate < todayStr)
    );
    
    setTodayCount(todayLeads.length);
    setOverdueCount(overdueLeads.length);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalAgentId = admin?._id || admin?.id;
    try {
      const response = await api.post('/leads', { 
            ...formData, 
            salesAgentId: finalAgentId,
            leadSource: activeCategory 
        });
      if (response.status === 200 || response.status === 201) {
        toast.success(`${activeCategory} Lead Added!`);
        setIsModalOpen(false);
        fetchLeads();
        setFormData({ date: "", name: "", email: "", location: "", phoneNumber: "", courseInterested: "Web Development", studentRequirement: "", location: "" });
      }
    } catch (error) { toast.error("Server Error"); }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const rawData = XLSX.utils.sheet_to_json(ws, { header: 1, blankrows: false });

        if (rawData.length < 2) return toast.warning("Excel sheet is empty or invalid!");

        let headerRowIndex = -1;
        for (let i = 0; i < rawData.length; i++) {
          const rowStr = rawData[i].map(String).join("").toLowerCase();
          if (rowStr.includes("name") || rowStr.includes("phone")) {
            headerRowIndex = i;
            break;
          }
        }

        if (headerRowIndex === -1) return toast.error("Excel-ல் 'NAME' அல்லது 'PHONE' தலைப்பு இல்லை!");

        const headers = rawData[headerRowIndex].map(h => String(h || "").toLowerCase().replace(/[^a-z0-9]/g, '').trim());

        const agentId = admin?._id || admin?.id;
        if (!agentId) return toast.error("User ID not found! Please login again.");

        const formattedLeads = [];

        for (let i = headerRowIndex + 1; i < rawData.length; i++) {
          const row = rawData[i];
          if (!row || row.length === 0 || row.every(cell => cell === null || cell === "")) continue;

          const rowData = {};
          headers.forEach((header, index) => { rowData[header] = row[index]; });

          const parseExcelDate = (excelDate) => {
            let parsedDate = new Date();
            if (excelDate && !isNaN(excelDate)) {
              parsedDate = new Date((excelDate - (25567 + 2)) * 86400 * 1000);
            } else if (typeof excelDate === 'string' && excelDate.includes('/')) {
              const parts = excelDate.split('/');
              if (parts.length === 3) parsedDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
            }
            if (isNaN(parsedDate.getTime())) parsedDate = new Date();
            const year = parsedDate.getFullYear();
            const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
            const day = String(parsedDate.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
          };

          const name = rowData['name'] || rowData['clientname'] || 'Unknown';
          const phoneStr = String(rowData['phone'] || rowData['phonenumber'] || rowData['mobile'] || '').trim();

          if (name === 'Unknown' && phoneStr === '') continue;

          let rawcourse = String(rowData['course'] || rowData['courseInterested'] || '').trim();
          let finalcourse = 'Web Development';
          if (rawcourse.toLowerCase().includes('website') || rawcourse.toLowerCase().includes('web')) finalcourse = 'Web Development';
          else if (rawcourse.toLowerCase().includes('ads') || rawcourse.toLowerCase().includes('paid')) finalcourse = 'Paid Campaigns';
          else if (rawcourse.toLowerCase().includes('seo')) finalcourse = 'SEO';
          else if (rawcourse.toLowerCase().includes('branding')) finalcourse = 'Personal Branding';
          else if (rawcourse) finalcourse = rawcourse;

          formattedLeads.push({
            date: parseExcelDate(rowData['date']),
            name: name,
            email: rowData['email'] || rowData['emailid'] || '',
            location: rowData['Location'] || rowData['location'] || '',
            phoneNumber: phoneStr,
            courseInterested: finalcourse,
            studentRequirement: rowData['studentRequirement'] || rowData['studentRequirementtype'] || '',
            location: rowData['location'] || '',
            salesAgentId: agentId,
            leadSource: activeCategory
          });
        }

        sendLeadsToBackend(formattedLeads, agentId);
      } catch (err) {
        toast.error("Error reading Excel file. Check format.");
      }
    };
    reader.readAsBinaryString(file);
  };

  const sendLeadsToBackend = async (importedLeads, agentId) => {
    toast.info("Importing leads, please wait...");
    try {
      const res = await api.post('/leads/import', { leads: importedLeads, salesAgentId: agentId });
      const responseData = res.data;
      if (res.status === 200 || res.status === 201) {
        toast.success(`Success! ${responseData.count} leads imported to ${activeCategory} pipeline.`);
        fetchLeads();
      } else {
        toast.error(responseData.message || "Import failed on server");
      }
    } catch (error) {
      toast.error("Error importing leads to server");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`${activeCategory} Leads Export`, 14, 15);
    
    const tableColumn = ["Date", "Name", "Location", "Phone", "course", "Status"];
    const tableRows = [];

    filteredLeads.forEach(lead => {
      const leadData = [
        lead.date || "-",
        lead.name || "-",
        lead.location || "-",
        lead.phoneNumber || "-",
        lead.courseInterested || "-",
        lead.callStatus || "-"
      ];
      tableRows.push(leadData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    
    doc.save(`${activeCategory}_Leads.pdf`);
  };

  if (!activeCategory) {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backgroundColor: '#f8fafc',
            fontFamily: "'Inter', -apple-system, sans-serif"
        }}>
            <div style={{ width: '100%', maxWidth: '900px', marginBottom: '50px' }}>
                <button 
                    onClick={handleBack} 
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
                        backgroundColor: '#ffffff', color: '#475569', border: '1px solid #e2e8f0',
                        borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                        transition: 'all 0.25s ease', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', marginBottom: '30px', outline: 'none'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateX(-3px)'; e.currentTarget.style.borderColor = '#ff7f50'; e.currentTarget.style.color = '#ff7f50'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569'; }}
                >
                    <ArrowLeft size={16} strokeWidth={2.5} /> 
                    <span>Back to CRM</span>
                </button>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>
                        SALES PIPELINE
                    </p>
                    <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', marginBottom: '10px', letterSpacing: '-0.5px' }}>
                        Choose Your Channel
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '16px', fontWeight: '400', maxWidth: '500px', margin: '0 auto', lineHeight: '1.6' }}>
                        Select a pipeline to monitor and manage your leads performance
                    </p>
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '24px',
                width: '100%',
                maxWidth: '900px'
            }}>
                
                {/* Meta Leads Card */}
                <div 
                    onClick={() => setActiveCategory('Meta')}
                    style={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '20px',
                        width: '260px',
                        padding: '32px 28px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        position: 'relative',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                        overflow: 'hidden'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 69, 0, 0.12)'; e.currentTarget.style.borderColor = '#FF4500'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                >
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                        <MousePointer2 size={28} color="#FF4500" strokeWidth={2} />
                    </div>
                    <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 6px 0' }}>Meta Leads</h2>
                    <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 16px 0', fontWeight: '400' }}>Manage Inbound Ads</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FF4500', fontSize: '13px', fontWeight: '600' }}>
                        <span>Open Pipeline</span>
                        <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
                    </div>
                </div>

                {/* Cold Leads Card */}
                <div 
                    onClick={() => setActiveCategory('Cold')}
                    style={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '20px',
                        width: '260px',
                        padding: '32px 28px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        position: 'relative',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                        overflow: 'hidden'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.12)'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                >
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                        <Snowflake size={28} color="#3b82f6" strokeWidth={2} />
                    </div>
                    <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 6px 0' }}>Cold Leads</h2>
                    <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 16px 0', fontWeight: '400' }}>Calling & Manual List</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#3b82f6', fontSize: '13px', fontWeight: '600' }}>
                        <span>Open Pipeline</span>
                        <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
                    </div>
                </div>

            </div>
        </div>
    );
  }

  return (
    <div className="dashboard-container1">
      <div className="dashboard-content">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '28px'}}>
            <button onClick={handleBack} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '9px 18px', backgroundColor: '#ffffff', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.25s ease', boxShadow: '0 1px 2px rgba(0,0,0,0.04)', outline: 'none' }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fff7ed'; e.currentTarget.style.borderColor = '#ff7f50'; e.currentTarget.style.color = '#ff7f50'; e.currentTarget.style.transform = 'translateX(-2px)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                <ArrowLeft size={15} strokeWidth={2.5} /> <span>Change Category</span>
            </button>
            <div style={{textAlign:'right'}}>
                <h2 style={{margin:0, color: '#0f172a', fontSize: '22px', fontWeight: '800', letterSpacing: '-0.3px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'flex-end'}}>
                    <span style={{ background: activeCategory === 'Meta' ? 'linear-gradient(135deg, #FF4500, #f97316)' : 'linear-gradient(135deg, #3b82f6, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{activeCategory.toUpperCase()}</span>
                    <span>PIPELINE</span>
                </h2>
                <span style={{fontSize:'12px', color:'#94a3b8', fontWeight: '500'}}>Live Performance Stats</span>
            </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon target"><Target size={22} /></div>
            <div className="stat-info"><h3>{activeCategory} Goals</h3><p className="stat-number">{closedCount} / {TARGET_GOAL}</p></div>
          </div>
          <div className="stat-card" onClick={() => navigate(`/admin/leads/all?source=${activeCategory}`)} style={{ cursor: 'pointer' }}>
            <div className="stat-icon leads"><Users size={22} /></div>
            <div className="stat-info"><h3>Total {activeCategory} Leads</h3><p className="stat-number">{filteredLeads.length}</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon performance"><TrendingUp size={22} /></div>
            <div className="stat-info"><h3>Closure Rate</h3><p className="stat-number">{conversionRate}%</p></div>
          </div>
        </div>

        <div style={{ marginTop: '32px', marginBottom: '32px' }}>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>{activeCategory} Reminders</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            {/* Today Card */}
            <div 
              onClick={() => navigate(`/admin/leads/followups/today?source=${activeCategory}`)} 
              style={{ 
                cursor: 'pointer', 
                background: todayCount > 0 ? 'linear-gradient(135deg, #fefce8, #fef9c3)' : '#fff',
                border: todayCount > 0 ? '1px solid #fde047' : '1px solid #e2e8f0',
                borderRadius: '14px', 
                padding: '20px 24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                boxShadow: todayCount > 0 ? '0 4px 12px rgba(253, 224, 71, 0.25)' : '0 1px 3px rgba(0,0,0,0.04)'
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = todayCount > 0 ? '0 4px 12px rgba(253, 224, 71, 0.25)' : '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: todayCount > 0 ? '#fbbf24' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bell size={20} color={todayCount > 0 ? '#fff' : '#94a3b8'} />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', fontWeight: '500' }}>Today's Tasks</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Scheduled Follow-ups</p>
                </div>
              </div>
              <div style={{ 
                minWidth: '42px', height: '42px', borderRadius: '12px', 
                background: todayCount > 0 ? '#f59e0b' : '#f1f5f9', 
                color: todayCount > 0 ? '#fff' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontSize: '18px', fontWeight: '800' 
              }}>
                {todayCount}
              </div>
            </div>

            {/* Missed Card */}
            <div 
              onClick={() => navigate(`/admin/leads/followups/pending?source=${activeCategory}`)} 
              style={{ 
                cursor: 'pointer', 
                background: overdueCount > 0 ? 'linear-gradient(135deg, #fef2f2, #fee2e2)' : '#fff',
                border: overdueCount > 0 ? '1px solid #fca5a5' : '1px solid #e2e8f0',
                borderRadius: '14px', 
                padding: '20px 24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                boxShadow: overdueCount > 0 ? '0 4px 12px rgba(252, 165, 165, 0.25)' : '0 1px 3px rgba(0,0,0,0.04)'
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = overdueCount > 0 ? '0 4px 12px rgba(252, 165, 165, 0.25)' : '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: overdueCount > 0 ? '#ef4444' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <History size={20} color={overdueCount > 0 ? '#fff' : '#94a3b8'} />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', fontWeight: '500' }}>Overdue</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '14px', fontWeight: '600', color: overdueCount > 0 ? '#dc2626' : '#0f172a' }}>Missed Follow-ups</p>
                </div>
              </div>
              <div style={{ 
                minWidth: '42px', height: '42px', borderRadius: '12px', 
                background: overdueCount > 0 ? '#dc2626' : '#f1f5f9', 
                color: overdueCount > 0 ? '#fff' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontSize: '18px', fontWeight: '800' 
              }}>
                {overdueCount}
              </div>
            </div>

          </div>
        </div>

        <div className="leads-section-header" style={{marginTop:'35px'}}>
          <h2 className="section-title">course Segmentation</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button className="add-lead-btn" style={{ background: '#ef4444', borderColor: '#dc2626', display: 'flex', alignItems: 'center', gap: '5px' }} onClick={downloadPDF}><Download size={16} /> Download PDF</button>
            <button className="add-lead-btn" style={{ background: '#10b981', borderColor: '#059669', display: 'flex', alignItems: 'center', gap: '5px' }} onClick={() => fileInputRef.current.click()}><Upload size={16} /> Import Excel</button>
            <input type="file" accept=".xlsx, .xls" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileUpload} />
            <button className="add-lead-btn" onClick={() => setIsModalOpen(true)}><Plus size={18} /> New {activeCategory} Lead</button>
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderLeft: `3px solid ${activeCategory === 'Meta' ? '#f97316' : '#3b82f6'}`, borderRadius: '8px', padding: '12px 16px', marginBottom: '20px', fontSize: '13px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '8px' }}>
          Imported Excel leads will be automatically added to <strong style={{ color: '#0f172a' }}>{activeCategory} Pipeline</strong>.
        </div>

        <div className="course-card-grid">
          {courseOptions.map((course) => {
            const courseLeads = filteredLeads.filter(l => l.courseInterested === course);
            const count = courseLeads.length;
            
            const hasAlert = courseLeads.some(l => {
              if (l.leadStage === 'Follow-up' && l.followupAlertDate) {
                return new Date(`${l.followupAlertDate}T${l.followupAlertTime || '00:00'}`) <= currentTime;
              }
              if (l.leadStage === 'Demo Scheduled' && l.demoAlertDate) {
                return new Date(`${l.demoAlertDate}T${l.demoAlertTime || '00:00'}`) <= currentTime;
              }
              if (l.leadStage === 'Lead' && l.callbackAlertDate) {
                return new Date(`${l.callbackAlertDate}T${l.callbackAlertTime || '00:00'}`) <= currentTime;
              }
              return false;
            });
            
            return (
                <div key={course} className="course-card" onClick={() => navigate(`/admin/leads/course/${course}?source=${activeCategory}`)} style={{ position: 'relative' }}>
                    {hasAlert && <span className="pulse-alert"></span>}
                    <span className="course-name">{course}</span>
                    {count > 0 && <span className="course-count">{count}</span>}
                </div>
            );
          })}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add {activeCategory} Lead</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="lead-form">
              <div className="form-grid">
                <div className="form-group"><label>Date</label><input type="date" name="date" required value={formData.date} onChange={handleChange} /></div>
                <div className="form-group"><label>Student Name</label><input type="text" name="name" required placeholder="Student Name" value={formData.name} onChange={handleChange} /></div>
                <div className="form-group"><label>Phone</label><input type="tel" name="phoneNumber" required placeholder="Phone" value={formData.phoneNumber} onChange={handleChange} /></div>
                <div className="form-group"><label>WhatsApp</label><input type="tel" name="whatsappNumber" placeholder="WhatsApp Number" value={formData.whatsappNumber || ''} onChange={handleChange} /></div>
                <div className="form-group">
                  <label>Course</label>
                  <select name="courseInterested" value={formData.courseInterested} onChange={handleChange}>
                    {courseOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
                  </select>
                </div>
                <div className="form-group"><label>Location</label><input type="text" name="location" placeholder="City" value={formData.location} onChange={handleChange} /></div>
                <div className="form-group"><label>Location</label><input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} /></div>
              </div>
              <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '8px', marginTop: '10px', fontSize: '13px', color: '#64748b' }}>
                ℹ️ This record will be categorized under <b>{activeCategory} Leads</b> pipeline.
              </div>
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLeadsDashboard;


