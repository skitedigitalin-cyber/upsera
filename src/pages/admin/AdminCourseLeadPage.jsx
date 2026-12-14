import api from '../../api';
import { API_BASE } from '../../api';
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Check, X, Phone, User, Briefcase, MapPin, Calendar, 
  CreditCard, Activity, ClipboardCheck, MessageSquare, Lock, Mail, 
  Link, ShoppingCart, MousePointer2, Snowflake 
} from 'lucide-react'; 
import { toast } from 'react-toastify';
import './CourseLeadPage.css'; 

// --- CALL STATUS BADGES COMPONENT ---
const CallStatusBadges = ({ history = [] }) => {
  if (!history || history.length === 0) return null;

  const counts = history.reduce((acc, entry) => {
    const s = entry.status;
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});

  const total = history.length;

  const badgeStyle = (bg, color) => ({
    display: 'inline-flex', alignItems: 'center', gap: '5px',
    padding: '3px 9px', borderRadius: '20px', fontSize: '11px',
    fontWeight: '600', background: bg, color: color
  });

  const dotStyle = (bg) => ({
    display: 'inline-block', width: '6px', height: '6px',
    borderRadius: '50%', background: bg, flexShrink: 0
  });

  return (
    <div style={{ 
      display: 'flex', gap: '6px', flexWrap: 'wrap', 
      padding: '6px 0 12px 28px', alignItems: 'center',
      borderBottom: '1px solid #f3f4f6'
    }}>
      {counts['Attend'] > 0 && (
        <span style={badgeStyle('#dcfce7', '#166534')}>
          <span style={dotStyle('#16a34a')} /> Attend ×{counts['Attend']}
        </span>
      )}
      {counts['Not Attend'] > 0 && (
        <span style={badgeStyle('#fee2e2', '#991b1b')}>
          <span style={dotStyle('#dc2626')} /> Not Attend ×{counts['Not Attend']}
        </span>
      )}
      {counts['Callback'] > 0 && (
        <span style={badgeStyle('#dbeafe', '#1e40af')}>
          <span style={dotStyle('#2563eb')} /> Callback ×{counts['Callback']}
        </span>
      )}
      <span style={{ fontSize: '11px', color: '#9ca3af', marginLeft: '2px' }}>
        Total: {total}
      </span>
    </div>
  );
};

// --- ACTION ROW COMPONENT ---
const ActionRow = ({ label, icon: Icon, name, value, type = "text", options = [], onSave, colorClass = "", disabled = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => {
    if (!isEditing) {
      setTempValue(value);
    }
  }, [value, isEditing]);

  const handleSave = () => {
    onSave(name, tempValue);
    setIsEditing(false);
  };

  const handleEditClick = () => {
    if (!disabled) {
      setTempValue(value); 
      setIsEditing(true);
    } else {
      toast.info("This field is locked.");
    }
  };

  const renderValue = () => {
    if (!value && value !== 0) return <span style={{opacity: 0.5, fontStyle: 'italic'}}>Set Value</span>;
    if (type === 'url') {
      const href = value.startsWith('http') ? value : `https://${value}`;
      return (
        <a href={href} target="_blank" rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()} 
          style={{ color: '#2563eb', textDecoration: 'underline', cursor: 'pointer' }}
        >
          {value}
        </a>
      );
    }
    return value;
  };

  return (
    <div className="action-row">
      <div className="row-label">
        {Icon && <Icon size={18} color="#9ca3af" />}
        <span>{label}</span>
      </div>
      {isEditing ? (
        <div className="edit-actions">
          {type === 'select' ? (
            <select className="modern-select" value={tempValue || ''} onChange={(e) => setTempValue(e.target.value)}>
              <option value="" disabled>Select...</option>
              {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          ) : (
            <input type={type} className="modern-input" value={tempValue || ''} onChange={(e) => setTempValue(e.target.value)} />
          )}
          <button className="action-btn save-btn" onClick={handleSave}><Check size={16} /></button>
          <button className="action-btn cancel-btn" onClick={() => { setIsEditing(false); setTempValue(value); }}><X size={16} /></button>
        </div>
      ) : (
        <div 
          className={`editable-value-container ${disabled ? 'disabled' : ''}`} 
          onClick={handleEditClick}
          title={disabled ? "Locked" : "Click to Edit"}
        >
          <div className={`value-pill ${colorClass}`}>{renderValue()}</div>
          {disabled && <Lock size={14} className="lock-icon" />}
        </div>
      )}
    </div>
  );
};

// --- MAIN PAGE ---
const AdminCourseLeadPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ URL-லிருந்து id எடுக்கும்

  const [currentLead, setCurrentLead] = useState(null);
  const [loading, setLoading] = useState(true);

  const storedUser = JSON.parse(
    localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || 
    localStorage.getItem('adminToken') ? JSON.stringify({role: 'admin', name: 'Admin'}) : null || 
    localStorage.getItem("userData") || '{}'
  );

  // ✅ REFRESH FIX — state இல்லன்னா (refresh case) API-லிருந்து fetch பண்ணும்
 // ✅ எப்பவும் fetch பண்ணும் — state-ஐ நம்பாது
  useEffect(() => {
    if (id) {
      fetchLead();
    }
  }, [id]);

const fetchLead = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/leads/${id}`);
      const data = response.data;
      if (response.status === 200 || response.status === 201) {
        setCurrentLead(data.lead);
      } else {
        toast.error("Lead not found");
        navigate(-1);
      }
    } catch (err) {
      toast.error("Server Error");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };
  const [isEditingPriority, setIsEditingPriority] = useState(false);
  const [tempPriority, setTempPriority] = useState('');

  useEffect(() => {
    if (currentLead?.priority) {
      setTempPriority(currentLead.priority);
    }
  }, [currentLead]);

  const courseOptions = [
    "Web Development", "SEO", "Paid Campaigns", "Personal Branding", "Full Digital Marketing"
  ];

  const getStatusColor = (val) => {
    if (!val) return '';
    const v = val.toLowerCase();
    if (v === 'attend' || v === 'yes' || v === 'okay' || v === 'open' || v === 'completed' || v === 'meta') return 'green';
    if (v === 'not attend' || v === 'no' || v === 'not' || v === 'rejected' || v === 'pending' || v === 'cold') return 'red';
    if (v === 'callback' || v === 'closed' || v === 'blue') return 'blue';
    return '';
  };

  const updateField = async (fieldName, newValue) => {
    const leadId = currentLead._id || currentLead.id;
    const prevLead = currentLead;

    // ✅ Optimistic update
    let optimisticLead = { ...currentLead, [fieldName]: newValue };

    // ✅ Call Status history append
    if (fieldName === 'callStatus') {
      optimisticLead.callHistory = [
        ...(currentLead.callHistory || []),
        { status: newValue, date: new Date().toISOString() }
      ];
    }

    setCurrentLead(optimisticLead);

    try {
      const response = await api.put(`/leads/${leadId}/call`, optimisticLead);
      const data = response.data;
      if (response.status === 200 || response.status === 201) {
        setCurrentLead(prev => ({ ...prev, ...data.lead }));
        toast.success(`${fieldName} updated`);
      } else {
        setCurrentLead(prevLead); // revert
        toast.error(data.message);
      }
    } catch (err) {
      setCurrentLead(prevLead); // revert
      toast.error("Server Error");
    }
  };

  const savePriority = () => {
    updateField('priority', tempPriority);
    setIsEditingPriority(false);
  };

  const isPaymentUnlocked = 
    currentLead?.callStatus === 'Attend' && 
    currentLead?.followUpStatus === 'Yes';

  // Loading screen
  if (loading) return (
    <div style={{ 
      display: 'flex', alignItems: 'center', justifyContent: 'center', 
      height: '100vh', fontSize: '14px', color: '#9ca3af',
      flexDirection: 'column', gap: '12px'
    }}>
      <div style={{
        width: '32px', height: '32px', border: '3px solid #f3f4f6',
        borderTop: '3px solid #ff7f50', borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }}/>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      Loading lead...
    </div>
  );

  if (!currentLead) return null;

  return (
    <div className="modern-container">

      {/* HEADER */}
      <header className="modern-header">
        <div>
          <button 
            onClick={() => navigate(-1)} 
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', backgroundColor: '#ffffff', color: '#64748b',
              border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '13px',
              fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)', outline: 'none', marginBottom: '10px'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
              e.currentTarget.style.borderColor = '#cbd5e1';
              e.currentTarget.style.color = '#0f172a';
              e.currentTarget.style.transform = 'translateX(-3px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.color = '#64748b';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <div className="header-content">
          <h1 className="lead-title">{currentLead.name}</h1>
          {isEditingPriority ? (
            <div className="edit-actions">
              <select className="modern-select" style={{padding: '4px', minWidth: '100px'}}
                value={tempPriority} onChange={(e) => setTempPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <button className="action-btn save-btn" onClick={savePriority}><Check size={14} /></button>
              <button className="action-btn cancel-btn" onClick={() => setIsEditingPriority(false)}><X size={14} /></button>
            </div>
          ) : (
            <span 
              className={`badge-priority ${currentLead.priority?.toLowerCase()}`}
              onClick={() => setIsEditingPriority(true)}
              title="Click to edit priority"
            >
              {currentLead.priority || 'Medium'} Priority
            </span>
          )}
        </div>
      </header>

      {/* GRID */}
      <div className="details-grid-layout">

        {/* LEFT — CLIENT PROFILE */}
        <div className="info-card">
          <div className="card-heading">
            <User size={20} color="#ff7f50"/> Client Profile
          </div>
          <div className="action-list">
            <ActionRow 
              label="Lead Source" 
              icon={currentLead.leadSource === 'Cold' ? Snowflake : MousePointer2} 
              name="leadSource" value={currentLead.leadSource || 'Meta'} 
              type="select" options={['Meta', 'Cold']} onSave={updateField} 
              colorClass={getStatusColor(currentLead.leadSource || 'Meta')}
            />
            <ActionRow label="Full Name" icon={User} name="name" value={currentLead.name} type="text" onSave={updateField} />
            <ActionRow label="Email" icon={Mail} name="email" value={currentLead.email} type="email" onSave={updateField} />
            <ActionRow label="Location" icon={Briefcase} name="location" value={currentLead.location} type="text" onSave={updateField} />
            <ActionRow label="Website" icon={Link} name="website" value={currentLead.website} type="url" onSave={updateField} />
            <ActionRow 
                    label="Phone" icon={Phone} name="phoneNumber" 
                    value={currentLead.phoneNumber} type="tel" onSave={updateField} 
                />

                <ActionRow 
                    label="WhatsApp" icon={Phone} name="whatsappNumber" 
                    value={currentLead.whatsappNumber} type="tel" onSave={updateField} 
                /><ActionRow label="studentRequirement Type" icon={Activity} name="studentRequirement" value={currentLead.studentRequirement} type="text" onSave={updateField} />
            <ActionRow label="Location" icon={MapPin} name="location" value={currentLead.location} type="text" onSave={updateField} />
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
              padding: '12px 0', borderBottom: '1px solid #f3f4f6', fontSize: '14px'
            }}>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', color: '#9ca3af'}}>
                <Calendar size={18} /><span>Date Added</span>
              </div>
              <span style={{fontWeight: '500', color: '#374151'}}>
                {currentLead.date ? new Date(currentLead.date).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — LEAD CONSOLE */}
        <div className="info-card">
          <div className="card-heading">
            <Activity size={20} color="#ff7f50"/> Lead Console
          </div>
          <div className="action-list">
            <ActionRow label="Course" icon={Briefcase} name="courseInterested" value={currentLead.courseInterested} type="select" options={courseOptions} onSave={updateField} />
            
            <ActionRow 
              label="Call Status" icon={Phone} name="callStatus" 
              value={currentLead.callStatus} 
              type="select" options={['Lead', 'Callback (1)', 'Callback (2)', 'Not Attend', 'Dropped']} 
              onSave={updateField} colorClass={getStatusColor(currentLead.callStatus)} 
            />
            <CallStatusBadges history={currentLead.callHistory || []} />

            <ActionRow label="Full Amount (₹)" icon={CreditCard} name="fullAmount" value={currentLead.fullAmount} type="number" onSave={updateField} colorClass="purple" />
            <ActionRow label="Advance Received (₹)" icon={CreditCard} name="advanceAmount" value={currentLead.advanceAmount} type="number" onSave={updateField} colorClass="green" />
            
            <div style={{margin: '15px 0', borderTop: '1px dashed #e5e7eb'}}></div>
            
            <ActionRow 
              label="Deal Closed?" icon={Check} name="closing" 
              value={currentLead.closing} type="select" options={['Yes', 'No']} 
              onSave={updateField} colorClass={getStatusColor(currentLead.closing)}
              disabled={!isPaymentUnlocked}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminCourseLeadPage;


