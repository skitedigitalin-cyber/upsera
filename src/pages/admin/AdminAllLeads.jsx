import api from '../../api';
import { API_BASE } from '../../api';
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom'; // ✅ Added useSearchParams
import { ArrowLeft, Filter, X, Trash2, MousePointer2, Snowflake, Download } from 'lucide-react'; // ✅ Added Icons
import './AllLeadPage.css';
import { toast } from 'react-toastify';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AllLeadPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams(); // ✅ To get ?source=Meta/Cold
  const source = searchParams.get('source'); 

  const storedUser = JSON.parse(
    localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || 
    localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || 
    localStorage.getItem("userData") || '{}'
  );
  const isManager = storedUser?.role?.toLowerCase() === 'manager';

  const handleBack = () => {
    if (isManager) navigate('/admin/leads/leads');
    else navigate(-1);
  };

  const [leads, setLeads] = useState([]);      
  const [filteredLeads, setFilteredLeads] = useState([]); 

  // Filter States
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedcourse, setSelectedcourse] = useState('All');

  const courseOptions = [
    "All", "Web Development", "SEO", "Paid Campaigns", 
    "Personal Branding", "Full Digital Marketing"
  ];

  const isAdmin = location.pathname.includes('admin');

  useEffect(() => {
    fetch(`${API_BASE}/leads/common/all`)
      .then((res) => (res.data))
      .then((data) => {
        if (Array.isArray(data)) {
            // ✅ Logic to filter by Source (Meta or Cold)
            let resultData = data;
            if (source === 'Meta') {
                resultData = data.filter(l => l.leadSource === 'Meta' || !l.leadSource);
            } else if (source === 'Cold') {
                resultData = data.filter(l => l.leadSource === 'Cold');
            }

            resultData.sort((a, b) => new Date(b.date) - new Date(a.date));
            setLeads(resultData);
            setFilteredLeads(resultData);
        }
      })
      .catch((err) => console.error("Error loading leads", err));
  }, [source]); // ✅ Added source as dependency

  const handleDelete = async (e, leadId) => {
    e.stopPropagation();
    if (!window.confirm("Delete this lead permanently?")) return;

    try {
        const response = await fetch(`${API_BASE}/leads/delete/${leadId}`, {
            method: 'DELETE',
        });

        if (response.status === 200 || response.status === 201) {
            const updatedList = leads.filter(lead => (lead._id || lead.id) !== leadId);
            setLeads(updatedList);
            setFilteredLeads(prev => prev.filter(lead => (lead._id || lead.id) !== leadId));
            toast.success("Lead Deleted");
        } else {
            toast.error("Failed to delete");
        }
    } catch (error) {
        toast.error("Server Error");
    }
  };

  const handleFilter = () => {
    let result = leads;
    if (selectedcourse !== 'All') {
      result = result.filter(lead => lead.courseInterested === selectedcourse);
    }
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);
      result = result.filter(lead => {
        const leadDate = new Date(lead.date);
        return leadDate >= start && leadDate <= end;
      });
    }
    setFilteredLeads(result);
  };

  const resetFilters = () => {
    setFromDate('');
    setToDate('');
    setSelectedcourse('All');
    setFilteredLeads(leads);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`All ${source || ''} Leads Export`, 14, 15);
    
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
    
    doc.save(`All_${source || 'Leads'}.pdf`);
  };

  return (
    <div className="all-leads-container">
        
        {/* 1. HEADER */}
        <div className="leads-header">
            <div className="header-left">
               <button className="btn-back" onClick={handleBack}>
                    <ArrowLeft size={18} /> Back
               </button>
                <div className="header-text">
                    <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {source === 'Meta' ? <MousePointer2 size={24} color="#1877F2" /> : source === 'Cold' ? <Snowflake size={24} color="#64748b" /> : null}
                        All {source || ''} Leads Overview
                    </h2>
                </div>
            </div>
            <button className="btn-back" style={{ background: '#ef4444', color: 'white', borderColor: '#dc2626' }} onClick={downloadPDF}>
                 <Download size={18} /> Download PDF
            </button>
        </div>

        {/* 2. NEW INLINE FILTER BAR */}
        <div className="inline-filter-container">
            
            {/* From Date */}
            <div className="inline-group">
                <span className="inline-label">From:</span>
                <input 
                    type="date" 
                    className="inline-input"
                    value={fromDate} 
                    onChange={(e) => setFromDate(e.target.value)} 
                />
            </div>

            {/* To Date */}
            <div className="inline-group">
                <span className="inline-label">To:</span>
                <input 
                    type="date" 
                    className="inline-input"
                    value={toDate} 
                    onChange={(e) => setToDate(e.target.value)} 
                />
            </div>

            {/* course Select */}
            <div className="inline-group">
                <span className="inline-label">course:</span>
                <select 
                    className="inline-select"
                    value={selectedcourse} 
                    onChange={(e) => setSelectedcourse(e.target.value)}
                >
                    {courseOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>

            {/* Buttons */}
            <div className="inline-actions">
                <button className="inline-btn btn-primary" onClick={handleFilter}>
                    <Filter size={16} /> Filter
                </button>
                <button className="inline-btn btn-secondary" onClick={resetFilters}>
                    <X size={16} /> Reset
                </button>
            </div>
        </div>

        {/* 3. LEADS TABLE */}
        <div className="table-card">
            <table className="leads-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Student Name</th>
                        <th>Phone</th>
                        <th>Location</th>
                        <th>course</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th className="text-center">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredLeads.length === 0 ? (
                        <tr><td colSpan="8" className="no-data">No {source || ''} leads found matching criteria.</td></tr>
                    ) : (
                        filteredLeads.map((lead) => (
                            <tr 
                                key={lead._id || lead.id} 
                                className="clickable-row"
                                onClick={() => navigate(
                                    isAdmin 
                                    ? `/admin/leads/lead-detail/${lead._id}` 
                                    : `/lead-detail/${lead._id}`, 
                                    { state: { lead } }
                                )}
                            >
                                <td data-label="Date">{lead.date}</td>
                                <td data-label="Name" className="font-bold">{lead.name}</td>
                                <td data-label="Phone">{lead.phoneNumber}</td>
                                <td data-label="Location">{lead.location || '-'}</td>
                                <td data-label="course">{lead.courseInterested}</td>
                                <td data-label="Priority">
                                    <span className={`priority-badge ${lead.priority?.toLowerCase()}`}>
                                        {lead.priority}
                                    </span>
                                </td>
                                <td data-label="Status">
                                    <span className={`status-badge ${lead.closing === 'Yes' ? 'closed' : 'open'}`}>
                                        {lead.closing === 'Yes' ? 'Closed' : 'Open'}
                                    </span>
                                </td>
                                <td data-label="Action" className="text-center">
                                    <button 
                                        className="btn-icon-delete"
                                        onClick={(e) => handleDelete(e, lead._id || lead.id)}
                                        title="Delete Lead"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default AllLeadPage;


