import React, { useState, useEffect } from 'react';
import api from '../api';
import { X, Calendar, Clock, Phone, FileText, CheckCircle, Upload, MessageCircle, Eye, Save } from 'lucide-react';
import { toast } from 'react-toastify';

const callStatusColumns = ['New', 'Callback (1)', 'Callback (2)', 'Callback (3)', 'Callback (4)', 'Callback (5)', 'Not Attend', 'Dropped'];

const LeadDetailsModal = ({ lead, onClose }) => {
  const [callStatus, setCallStatus] = useState(lead.callStatus);
  const [alertDate, setAlertDate] = useState(lead.callbackAlertDate ? new Date(lead.callbackAlertDate).toISOString().split('T')[0] : '');
  const [alertTime, setAlertTime] = useState(lead.callbackAlertTime || '');
  const [description, setDescription] = useState('');
  const [dropReason, setDropReason] = useState(lead.dropReason || '');

  // Transition Modals
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showFollowupModal, setShowFollowupModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  
  const [transForm, setTransForm] = useState({ date: '', time: '', notes: '' });
  const [enrollForm, setEnrollForm] = useState({ fullAmount: '', advanceAmount: '' });
  const [screenshotBase64, setScreenshotBase64] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: lead.name || '',
    phoneNumber: lead.phoneNumber || '',
    whatsappNumber: lead.whatsappNumber || '',
    email: lead.email || '',
    location: lead.location || '',
    degree: lead.degree || '',
    collegeName: lead.collegeName || '',
    yearOfPassing: lead.yearOfPassing || '',
    courseInterested: lead.courseInterested || ''
  });

  useEffect(() => {
    // Pre-populate description based on status
    if (callStatus === 'Callback (1)') setDescription(lead.callback1Description || '');
    if (callStatus === 'Callback (2)') setDescription(lead.callback2Description || '');
    if (callStatus === 'Callback (3)') setDescription(lead.callback3Description || '');
    if (callStatus === 'Callback (4)') setDescription(lead.callback4Description || '');
    if (callStatus === 'Callback (5)') setDescription(lead.callback5Description || '');
  }, [callStatus]);

  const handleSaveCall = async () => {
    try {
      const payload = { callStatus, callbackAlertDate: alertDate, callbackAlertTime: alertTime };
      if (callStatus === 'Callback (1)') payload.callback1Description = description;
      if (callStatus === 'Callback (2)') payload.callback2Description = description;
      if (callStatus === 'Callback (3)') payload.callback3Description = description;
      if (callStatus === 'Callback (4)') payload.callback4Description = description;
      if (callStatus === 'Callback (5)') payload.callback5Description = description;
      if (callStatus === 'Dropped') {
        payload.dropReason = dropReason;
        payload.leadStage = 'Dropped';
        payload.droppedFromStage = lead.leadStage;
      }

      await api.put(`/leads/${lead._id}/call`, payload);
      toast.success('Call status updated!');
      onClose();
    } catch (err) {
      toast.error('Failed to update call status');
    }
  };

  const handleTransition = async (stage) => {
    try {
      let payload = { leadStage: stage };
      if (stage === 'Demo Scheduled') {
        payload.demoAlertDate = transForm.date;
        payload.demoAlertTime = transForm.time;
        payload.demoNotes = transForm.notes;
      }
      if (stage === 'Follow-up') {
        payload.followupAlertDate = transForm.date;
        payload.followupAlertTime = transForm.time;
        payload.followupNotes = transForm.notes;
      }
      
      await api.put(`/leads/${lead._id}/stage`, payload);
      toast.success(`Moved to ${stage}`);
      onClose();
    } catch (err) {
      toast.error(`Failed to move to ${stage}`);
    }
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      await api.put(`/leads/${lead._id}/stage`, {
        leadStage: 'Enrolled',
        fullAmount: enrollForm.fullAmount,
        screenshotAdvance: enrollForm.advanceAmount,
        paymentScreenshotBase64: screenshotBase64
      });
      toast.success('Student Enrolled Successfully!');
      onClose();
    } catch (err) {
      toast.error('Enrollment failed');
      setIsUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setScreenshotBase64(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    try {
      await api.put(`/leads/${lead._id}/call`, profileForm);
      toast.success('Student profile updated!');
      setShowProfileModal(false);
      onClose();
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const sendWhatsAppDetails = async () => {
    try {
      const res = await api.get('/config');
      const config = res.data.find(c => c.courseName === lead.courseInterested);
      const text = config ? config.whatsappTemplate : `Hello ${lead.name}, here are the details for ${lead.courseInterested}.`;
      window.open(`https://wa.me/91${lead.phoneNumber}?text=${encodeURIComponent(text)}`, '_blank');
    } catch (err) {
      toast.error('Failed to fetch template');
    }
  };

  const renderTransitionModal = (title, stage, setState) => (
    <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <div className="space-y-4">
          <div><label className="text-xs font-bold text-gray-500">Alert Date</label><input type="date" value={transForm.date} onChange={e=>setTransForm({...transForm, date: e.target.value})} className="w-full p-2 border rounded-lg"/></div>
          <div><label className="text-xs font-bold text-gray-500">Alert Time</label><input type="time" value={transForm.time} onChange={e=>setTransForm({...transForm, time: e.target.value})} className="w-full p-2 border rounded-lg"/></div>
          <div><label className="text-xs font-bold text-gray-500">Notes</label><textarea rows="3" value={transForm.notes} onChange={e=>setTransForm({...transForm, notes: e.target.value})} className="w-full p-2 border rounded-lg"></textarea></div>
          <div className="flex gap-2 pt-2">
            <button onClick={()=>setState(false)} className="flex-1 p-2 bg-gray-100 rounded-lg font-bold">Cancel</button>
            <button onClick={()=>handleTransition(stage)} className="flex-1 p-2 bg-brand text-white rounded-lg font-bold">Save</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[95vh] flex flex-col shadow-2xl relative overflow-hidden" style={{boxSizing: 'border-box'}}>
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50 shrink-0">
          <div>
            <h2 className="text-2xl font-black text-gray-800 flex items-center gap-3">
              {lead.name}
              <button onClick={()=>setShowProfileModal(true)} className="p-1.5 bg-brand/10 text-brand rounded-lg hover:bg-brand hover:text-white transition-colors" title="View Student Profile">
                <Eye size={18}/>
              </button>
            </h2>
            <div className="flex gap-4 text-sm text-gray-500 mt-1 font-medium">
              <span className="flex items-center gap-1"><Phone size={14}/> {lead.phoneNumber}</span>
              <span className="bg-brand/10 text-brand px-2 py-0.5 rounded text-xs font-bold">{lead.courseInterested}</span>
            </div>
          </div>
          <div className="flex gap-2">
            {lead.leadStage === 'Demo Scheduled' && (
              <button onClick={sendWhatsAppDetails} className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#20b858] transition-colors">
                <MessageCircle size={18} /> Send Details
              </button>
            )}
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><X/></button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Call UI */}
          <div className="space-y-8">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 border-b pb-2"><Phone size={18}/> Call Management</h3>
            
            <div>
              <label className="text-sm font-bold text-gray-700 block mb-2">Current Call Status</label>
              <select value={callStatus} onChange={e=>setCallStatus(e.target.value)} className="w-full p-3 rounded-xl border border-gray-200 font-semibold focus:border-brand outline-none">
                {callStatusColumns.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {callStatus.includes('Callback') && (
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-500 flex items-center gap-1 mb-1"><Calendar size={12}/> Alert Date</label>
                    <input type="date" value={alertDate} onChange={e=>setAlertDate(e.target.value)} className="w-full p-2 rounded-lg border"/>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 flex items-center gap-1 mb-1"><Clock size={12}/> Alert Time</label>
                    <input type="time" value={alertTime} onChange={e=>setAlertTime(e.target.value)} className="w-full p-2 rounded-lg border"/>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">Callback Description</label>
                  <textarea rows="3" value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 rounded-lg border outline-none focus:border-blue-300"></textarea>
                </div>
              </div>
            )}

            {callStatus === 'Dropped' && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                <label className="text-xs font-bold text-red-800 mb-1 block">Drop Reason</label>
                <textarea rows="3" value={dropReason} onChange={e=>setDropReason(e.target.value)} className="w-full p-2 rounded-lg border border-red-200 outline-none focus:border-red-400"></textarea>
              </div>
            )}

            <button onClick={handleSaveCall} className="w-full py-3 bg-gray-800 text-white font-bold rounded-xl hover:bg-black transition-colors">
              Save Call Details
            </button>
          </div>

          {/* Right: Stage Details & Transitions */}
          <div className="space-y-8">
            
            {/* Stage Details */}
            {lead.leadStage !== 'Lead' && (
              <div className="space-y-4">
                <h3 className={`font-bold flex items-center gap-2 border-b pb-2 ${lead.leadStage === 'Dropped' ? 'text-red-500 border-red-100' : 'text-brand border-gray-100'}`}>
                  <FileText size={18}/> 
                  {lead.leadStage === 'Demo Scheduled' ? 'Qualified' : (lead.leadStage === 'Follow-up' ? 'Appointment' : lead.leadStage === 'Enrolled' ? 'Enrollment' : lead.leadStage)} Details
                </h3>
                <div className={`p-4 rounded-xl border space-y-3 ${lead.leadStage === 'Dropped' ? 'bg-red-50 border-red-100' : 'bg-brand/5 border-brand/10'}`}>
                  {lead.leadStage === 'Demo Scheduled' && (
                    <>
                       <div className="grid grid-cols-2 gap-4">
                         <div><label className="text-xs font-bold text-gray-500">Alert Date</label><div className="font-semibold text-gray-800">{lead.demoAlertDate ? new Date(lead.demoAlertDate).toLocaleDateString('en-GB') : '-'}</div></div>
                         <div><label className="text-xs font-bold text-gray-500">Alert Time</label><div className="font-semibold text-gray-800">{lead.demoAlertTime || '-'}</div></div>
                       </div>
                       <div><label className="text-xs font-bold text-gray-500">Notes</label><div className="font-semibold text-gray-800 text-sm whitespace-pre-wrap">{lead.demoNotes || 'No notes added.'}</div></div>
                    </>
                  )}
                  {lead.leadStage === 'Follow-up' && (
                    <>
                       <div className="grid grid-cols-2 gap-4">
                         <div><label className="text-xs font-bold text-gray-500">Alert Date</label><div className="font-semibold text-gray-800">{lead.followupAlertDate ? new Date(lead.followupAlertDate).toLocaleDateString('en-GB') : '-'}</div></div>
                         <div><label className="text-xs font-bold text-gray-500">Alert Time</label><div className="font-semibold text-gray-800">{lead.followupAlertTime || '-'}</div></div>
                       </div>
                       <div><label className="text-xs font-bold text-gray-500">Notes</label><div className="font-semibold text-gray-800 text-sm whitespace-pre-wrap">{lead.followupNotes || 'No notes added.'}</div></div>
                    </>
                  )}
                  {lead.leadStage === 'Enrolled' && (
                     <>
                        <div><label className="text-xs font-bold text-gray-500">Total Course Fee</label><div className="font-semibold text-gray-800">₹{lead.fullAmount}</div></div>
                        <div><label className="text-xs font-bold text-gray-500">Collected Advance (Sales)</label><div className="font-semibold text-gray-800">₹{lead.screenshotAdvance || 0}</div></div>
                        <div><label className="text-xs font-bold text-gray-500">Official Paid (Receipts)</label><div className="font-semibold text-green-600">₹{lead.advanceAmount || 0}</div></div>
                        {lead.paymentScreenshot && <div className="mt-2"><a href={lead.paymentScreenshot} target="_blank" rel="noreferrer" className="text-brand font-bold text-sm underline">View Payment Screenshot</a></div>}
                     </>
                  )}
                  {lead.leadStage === 'Dropped' && (
                     <>
                        <div><label className="text-xs font-bold text-red-400">Dropped From Stage</label><div className="font-semibold text-red-700">{lead.droppedFromStage || 'Unknown'}</div></div>
                        <div><label className="text-xs font-bold text-red-400">Drop Reason</label><div className="font-semibold text-red-700 text-sm whitespace-pre-wrap">{lead.dropReason || 'No reason provided.'}</div></div>
                     </>
                  )}
                </div>
              </div>
            )}

            <h3 className="font-bold text-gray-800 flex items-center gap-2 border-b pb-2"><CheckCircle size={18}/> Stage Transition</h3>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col gap-4">
                {lead.leadStage === 'Lead' && (
                  <button onClick={()=>setShowDemoModal(true)} className="w-full py-4 bg-white border-2 border-brand/20 text-brand font-bold rounded-xl hover:bg-brand hover:text-white transition-colors">
                    Move to Qualified
                  </button>
                )}
              {lead.leadStage === 'Demo Scheduled' && (
                <button onClick={()=>setShowFollowupModal(true)} className="w-full py-4 bg-white border-2 border-orange-500/20 text-orange-600 font-bold rounded-xl hover:bg-orange-500 hover:text-white transition-colors">
                  Move to Appointment
                </button>
              )}
              {lead.leadStage === 'Follow-up' && (
                <button onClick={()=>setShowEnrollModal(true)} className="w-full py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30">
                  Enroll Student (Convert)
                </button>
              )}
              {lead.leadStage === 'Enrolled' && (
                <div className="text-center font-bold text-green-600 py-4">Student Enrolled Successfully 🎉</div>
              )}
              {lead.leadStage === 'Dropped' && (
                <div className="text-center font-bold text-red-500 py-4">Lead Dropped</div>
              )}
            </div>
          </div>
        </div>

      </div>

      {showDemoModal && renderTransitionModal('Move to Qualified', 'Demo Scheduled', setShowDemoModal)}
      {showFollowupModal && renderTransitionModal('Move to Appointment', 'Follow-up', setShowFollowupModal)}

      {showEnrollModal && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4">
          <form onSubmit={handleEnroll} className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
            <h3 className="text-2xl font-black mb-6 text-green-600">Enroll Student</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Full Course Fee (₹)</label>
                <input type="number" required value={enrollForm.fullAmount} onChange={e=>setEnrollForm({...enrollForm, fullAmount: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 text-lg font-bold"/>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Advance Amount Paid (₹)</label>
                <input type="number" required value={enrollForm.advanceAmount} onChange={e=>setEnrollForm({...enrollForm, advanceAmount: e.target.value})} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-green-500 text-lg font-bold"/>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Payment Screenshot</label>
                {!screenshotBase64 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors">
                    <input type="file" required onChange={handleFileChange} className="hidden" id="screenshot" accept="image/*"/>
                    <label htmlFor="screenshot" className="cursor-pointer flex flex-col items-center gap-2 text-gray-500">
                      <Upload size={24}/>
                      <span className="font-semibold text-sm">Click to Upload</span>
                    </label>
                  </div>
                ) : (
                  <div className="relative rounded-xl border border-gray-200 overflow-hidden w-full h-32 bg-gray-50 flex items-center justify-center group">
                    <img src={screenshotBase64} alt="Screenshot preview" className="max-h-full max-w-full object-contain" />
                    <button type="button" onClick={() => setScreenshotBase64(null)} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={14}/>
                    </button>
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={()=>setShowEnrollModal(false)} className="flex-1 p-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
                <button type="submit" disabled={isUploading} className={`flex-1 p-3 text-white rounded-xl font-bold shadow-lg transition-colors ${isUploading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}>
                  {isUploading ? 'Closing...' : 'Confirm Enrollment'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {showProfileModal && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-gray-800 flex items-center gap-2"><Eye size={20}/> Student Profile</h3>
              <button onClick={()=>setShowProfileModal(false)} className="p-2 hover:bg-gray-200 rounded-full"><X size={18}/></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Full Name</label>
                  <input value={profileForm.name} onChange={e=>setProfileForm({...profileForm, name: e.target.value})} className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Phone Number</label>
                  <input value={profileForm.phoneNumber} onChange={e=>setProfileForm({...profileForm, phoneNumber: e.target.value})} className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">WhatsApp Number</label>
                  <input value={profileForm.whatsappNumber} onChange={e=>setProfileForm({...profileForm, whatsappNumber: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Email</label>
                  <input value={profileForm.email} onChange={e=>setProfileForm({...profileForm, email: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">Location</label>
                <input value={profileForm.location} onChange={e=>setProfileForm({...profileForm, location: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
              </div>
              <hr className="border-gray-100"/>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Degree</label>
                  <input value={profileForm.degree} onChange={e=>setProfileForm({...profileForm, degree: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">College Name</label>
                  <input value={profileForm.collegeName} onChange={e=>setProfileForm({...profileForm, collegeName: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Year of Passing</label>
                  <input value={profileForm.yearOfPassing} onChange={e=>setProfileForm({...profileForm, yearOfPassing: e.target.value})} placeholder="Not filled" className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold focus:border-brand outline-none placeholder:text-red-300 placeholder:font-normal"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">Course Interested</label>
                <input value={profileForm.courseInterested} readOnly className="w-full p-2.5 rounded-lg border border-gray-200 font-semibold bg-gray-50 text-gray-500 outline-none cursor-not-allowed"/>
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={()=>setShowProfileModal(false)} className="flex-1 p-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
                <button onClick={handleSaveProfile} className="flex-1 p-3 bg-brand text-white rounded-xl font-bold hover:bg-brand-light transition-colors flex items-center justify-center gap-2">
                  <Save size={16}/> Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadDetailsModal;
