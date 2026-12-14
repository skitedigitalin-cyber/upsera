import React, { useState, useEffect } from 'react';
import api from '../../api';
import { Download, Plus, Search, FileText, Save, FileClock, Edit2 } from 'lucide-react';
import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';
import sealImg from '../../assets/seal.png';
import signImg from '../../assets/Sign.jpg';
import Pagination from '../../components/Pagination';

const Receipts = () => {
  const [activeTab, setActiveTab] = useState('create');
  const [receipts, setReceipts] = useState([]);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [studentSearchQuery, setStudentSearchQuery] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const [editingReceiptId, setEditingReceiptId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formData, setFormData] = useState({
    receiptNumber: '',
    date: new Date().toISOString().split('T')[0],
    studentName: '',
    address: '',
    course: '',
    days: '',
    totalAmount: '',
    previouslyPaid: 0,
    advancePaid: '',
    leadId: ''
  });

  const balance = (parseFloat(formData.totalAmount) || 0) - ((parseFloat(formData.previouslyPaid) || 0) + (parseFloat(formData.advancePaid) || 0));
  const currentDate = new Date().toLocaleDateString('en-GB'); // DD/MM/YYYY

  useEffect(() => {
    if (activeTab === 'history') fetchReceipts();
    if (activeTab === 'create') {
      fetchNextNumber();
      fetchStudents();
    }
  }, [activeTab, currentPage]);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/leads');
      setStudents(res.data.filter(s => s.leadStage === 'Enrolled'));
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const fetchNextNumber = async () => {
    try {
      const res = await api.get('/receipts/next-number');
      setFormData(prev => ({ ...prev, receiptNumber: res.data.nextNumber }));
    } catch (err) {
      console.error('Error fetching next number:', err);
    }
  };

  const fetchReceipts = async () => {
    try {
      const res = await api.get(`/receipts?page=${currentPage}&limit=15`);
      if (res.data.data) {
        setReceipts(res.data.data);
        setTotalPages(res.data.totalPages);
      } else {
        setReceipts(res.data || []);
      }
    } catch (err) {
      console.error('Error fetching receipts:', err);
    }
  };

  const handleCreateReceipt = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isEditing) {
        await api.put(`/receipts/${editingReceiptId}`, formData);
        alert('Receipt updated successfully!');
      } else {
        await api.post('/receipts', formData);
        alert('Receipt created successfully!');
      }
      
      setFormData({ receiptNumber: '', date: new Date().toISOString().split('T')[0], studentName: '', address: '', course: '', days: '', totalAmount: '', previouslyPaid: 0, advancePaid: '', leadId: '' });
      setIsEditing(false);
      setEditingReceiptId(null);
      fetchNextNumber();
      setActiveTab('history');
    } catch (err) {
      alert('Error saving receipt.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const generatePDF = async (receiptId, receiptName) => {
    const input = document.getElementById(`receipt-template-${receiptId}`) || document.getElementById(receiptId);
    if (!input) return;
    
    // Hide buttons during capture
    const buttons = input.querySelectorAll('.no-print');
    buttons.forEach(btn => btn.style.display = 'none');
    
    const originalStyle = input.getAttribute('style') || '';
    
    // Break element out of flex container to prevent cropping, without cloning
    input.setAttribute('style', `${originalStyle} position: fixed !important; top: 0 !important; left: 0 !important; min-width: 800px !important; width: 800px !important; min-height: 1000px !important; z-index: 99999 !important; background: white !important; margin: 0 !important; transform: none !important;`);
    
    try {
      // Small delay for DOM layout to update
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const imgData = await toPng(input, { 
        cacheBust: true, 
        pixelRatio: 2,
        backgroundColor: '#ffffff'
      });
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (input.offsetHeight * pdfWidth) / 800;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Receipt_${receiptName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error("PDF Generation failed", error);
      alert("PDF Generation failed: " + error.message);
    } finally {
      if (originalStyle) input.setAttribute('style', originalStyle);
      else input.removeAttribute('style');
      buttons.forEach(btn => btn.style.display = 'block');
    }
  };

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{isEditing ? 'Edit Receipt' : 'Create Receipt'}</h1>
        <div className="flex gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-100">
          <button 
            className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${activeTab === 'create' ? 'bg-brand text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => {
              setIsEditing(false);
              setEditingReceiptId(null);
              setActiveTab('create');
              setFormData({ receiptNumber: '', date: new Date().toISOString().split('T')[0], studentName: '', address: '', course: '', days: '', totalAmount: '', previouslyPaid: 0, advancePaid: '', leadId: '' });
              fetchNextNumber();
            }}
          >
            <Plus size={16} /> New Receipt
          </button>
          <button 
            className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors ${activeTab === 'history' ? 'bg-brand text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('history')}
          >
            <FileClock size={16} /> History
          </button>
        </div>
      </div>

      {activeTab === 'create' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          
          {/* LEFT PANEL - FORM */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="font-bold text-gray-700 flex items-center gap-2"><FileText size={18}/> Receipt Details</h2>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-8 custom-scrollbar">
              {/* Receipt Info */}
              <section>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Receipt No</label>
                    <input 
                      type="text" 
                      value={formData.receiptNumber} onChange={e => setFormData({...formData, receiptNumber: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand outline-none text-sm transition-all bg-gray-50 placeholder-gray-400"
                      placeholder="Leave empty to auto-generate"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Date</label>
                    <input 
                      type="date" 
                      value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand outline-none text-sm transition-all"
                    />
                  </div>
                </div>
              </section>

                {/* Student Selection */}
                <section>
                  <h3 className="text-brand font-bold text-sm uppercase tracking-wider mb-4 border-b pb-2">Student Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Select Enrolled Student</label>
                      <div className="relative">
                        <div 
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand outline-none text-sm transition-all bg-white flex items-center justify-between cursor-pointer"
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                          <span className={formData.leadId ? "text-gray-900" : "text-gray-500"}>
                            {formData.leadId ? `${students.find(s => s._id === formData.leadId)?.name || ''} (${students.find(s => s._id === formData.leadId)?.courseInterested || ''})` : '-- Choose a Student --'}
                          </span>
                          <span className="text-gray-400 text-xs">▼</span>
                        </div>

                        {isDropdownOpen && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            <div className="p-2 sticky top-0 bg-white border-b border-gray-100">
                              <input 
                                type="text" 
                                placeholder="Search student by name..." 
                                className="w-full px-3 py-1.5 rounded-md border border-gray-200 text-sm focus:border-brand focus:outline-none"
                                value={studentSearchQuery}
                                onChange={(e) => setStudentSearchQuery(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                autoFocus
                              />
                            </div>
                            <div className="p-1">
                              <div 
                                className="px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 rounded-md cursor-pointer"
                                onClick={() => {
                                  setFormData({ ...formData, leadId: '', studentName: '', address: '', course: '', totalAmount: '', previouslyPaid: 0 });
                                  setIsDropdownOpen(false);
                                  setStudentSearchQuery('');
                                }}
                              >
                                -- Choose a Student --
                              </div>
                              {students.filter(s => s.name.toLowerCase().includes(studentSearchQuery.toLowerCase())).map(student => (
                                <div 
                                  key={student._id}
                                  className="px-3 py-2 text-sm text-gray-800 hover:bg-brand hover:text-white rounded-md cursor-pointer"
                                  onClick={() => {
                                    setFormData({
                                      ...formData,
                                      leadId: student._id,
                                      studentName: student.name,
                                      address: student.billingAddress || `${student.location || ''}\nPh: ${student.phoneNumber}`,
                                      course: student.courseInterested,
                                      days: student.courseDuration || '',
                                      totalAmount: student.fullAmount || 0,
                                      previouslyPaid: student.advanceAmount || 0
                                    });
                                    setIsDropdownOpen(false);
                                    setStudentSearchQuery('');
                                  }}
                                >
                                  {student.name} <span className="text-xs opacity-70">({student.courseInterested})</span>
                                </div>
                              ))}
                              {students.filter(s => s.name.toLowerCase().includes(studentSearchQuery.toLowerCase())).length === 0 && (
                                <div className="px-3 py-2 text-sm text-gray-400 text-center">No students found</div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Address / Contact</label>
                      <textarea 
                        rows="2"
                        value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand outline-none text-sm transition-all resize-none"
                        placeholder="Enter Billing Address or Phone Number"
                      ></textarea>
                    </div>
                  </div>
                </section>

                {/* Course & Amount Details */}
                <section>
                  <h3 className="text-brand font-bold text-sm uppercase tracking-wider mb-4 border-b pb-2">Course Details</h3>
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8">
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Course Name</label>
                      <input 
                        type="text" 
                        value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand outline-none text-sm transition-all"
                        placeholder="e.g. Full Stack Web Development"
                      />
                    </div>
                    <div className="col-span-4">
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Duration</label>
                      <input 
                        type="text" 
                        value={formData.days} onChange={e => setFormData({...formData, days: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand outline-none text-sm transition-all"
                        placeholder="e.g. 90 Days"
                      />
                    </div>
                    <div className="col-span-12">
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Amount Paid Now (₹)</label>
                      <input 
                        type="number" min="0" max={formData.totalAmount - formData.previouslyPaid || 0}
                        value={formData.advancePaid} onChange={e => setFormData({...formData, advancePaid: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none text-sm font-bold text-green-600 bg-green-50"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </section>

              {/* Summary */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
                <span className="font-semibold text-gray-600">Balance Pending:</span>
                <span className="text-2xl font-black text-red-500">₹ {balance > 0 ? balance.toLocaleString() : '0'}</span>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 bg-white">
              <button 
                onClick={handleCreateReceipt}
                disabled={isLoading || !formData.studentName || !formData.course || !formData.totalAmount || !formData.advancePaid}
                className="w-full py-3 bg-green-500 text-white rounded-xl font-bold shadow-lg hover:bg-green-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (isEditing ? 'Updating...' : 'Saving...') : <><Save size={18} /> {isEditing ? 'Update Receipt' : 'Save Receipt'}</>}
              </button>
            </div>
          </div>

          {/* RIGHT PANEL - LIVE PREVIEW */}
          <div className="bg-gray-200 rounded-2xl overflow-hidden flex flex-col h-[calc(100vh-140px)] shadow-inner relative">
            <div className="p-4 bg-gray-800 text-white flex justify-between items-center shadow-md z-10">
              <span className="font-semibold text-sm">Live Preview</span>
              <div className="flex gap-4 items-center">
                <span className="text-xs text-gray-400">A4 Format</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center custom-scrollbar">
              {/* Actual Receipt Template rendering */}
              <div className="bg-white w-full max-w-[800px] shadow-2xl p-8 md:p-12 relative min-h-[1000px] shrink-0 text-left" id="receipt-template-live-preview">
                
                {/* Header */}
                <div className="flex justify-between items-start border-b-2 border-brand pb-6 mb-8 text-left">
                  <div className="text-left">
                    <img src="/logo.png" alt="Upsera" className="h-14 mb-4" />
                    <p className="text-gray-500 text-xs">237/9, Pollachi Main Rd, SIDCO Post,</p>
                    <p className="text-gray-500 text-xs">Rettiyar Colony, Coimbatore, Tamil Nadu 641021</p>
                    <p className="text-gray-500 text-xs mt-1">Phone: +91 93605 14241</p>
                    <p className="text-gray-500 text-xs">Email: upseraacademy@gmail.com</p>
                  </div>
                  <div className="text-right">
                    <h1 className="text-3xl font-black text-brand tracking-wider uppercase mb-2">RECEIPT</h1>
                    <p className="text-gray-800 text-sm font-bold">NO: <span className="font-normal text-gray-500">{formData.receiptNumber || 'Auto-generated'}</span></p>
                    <p className="text-gray-800 text-sm font-bold">DATE: <span className="font-normal text-gray-500">{formData.date ? new Date(formData.date).toLocaleDateString('en-GB') : currentDate}</span></p>
                  </div>
                </div>
                
                {/* Client Details */}
                <div className="mb-10 text-left">
                  <h3 className="text-brand font-bold uppercase tracking-wider mb-2 text-sm">Receipt To:</h3>
                  <p className="text-xl font-bold text-gray-900">{formData.studentName || 'Student Name'}</p>
                  <p className="text-gray-500 text-sm mt-1 whitespace-pre-wrap">{formData.address || 'Student Address / Contact Details'}</p>
                </div>

                {/* Table */}
                <table className="w-full mb-10 border-collapse text-left">
                  <thead>
                    <tr className="bg-brand text-white text-xs uppercase tracking-wider">
                      <th className="p-3 text-left font-bold w-1/2">Course Description</th>
                      <th className="p-3 text-center font-bold">Duration</th>
                      <th className="p-3 text-right font-bold">Amount Paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 text-gray-800 font-medium text-left">
                        <div className="font-bold text-sm">{formData.course || 'Course Name'}</div>
                        <div className="text-xs text-gray-500 mt-1">Professional Training Program</div>
                      </td>
                      <td className="p-4 text-center text-sm text-gray-600">{formData.days || '-'}</td>
                      <td className="p-4 text-right font-bold text-gray-800">₹ {formData.advancePaid ? Number(formData.advancePaid).toLocaleString() : '0'}</td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="p-4 text-right font-bold text-gray-600 uppercase text-xs tracking-wider">Total Amount Received</td>
                      <td className="p-4 text-right font-black text-gray-900 text-lg">₹ {formData.advancePaid ? Number(formData.advancePaid).toLocaleString() : '0'}</td>
                    </tr>
                  </tbody>
                </table>
                
                {/* Totals & T&C */}
                <div className="flex justify-between items-start mt-8 text-left gap-8">
                  <div className="w-2/3 text-left">
                    <h4 className="text-brand font-bold text-sm uppercase mb-2">Terms & Conditions</h4>
                    <ul className="text-[10px] text-gray-500 list-disc pl-4 space-y-1 text-left">
                      <li>Admission fee and advance payments are non-refundable.</li>
                      <li>The remaining balance must be paid before the completion of the course or as per the agreed installment schedule.</li>
                      <li>Upsera reserves the right to suspend classes for students with overdue fees.</li>
                      <li>Certificate will be issued only upon successful completion of the course and full payment of fees.</li>
                    </ul>
                  </div>
                  
                  <div className="w-1/3 bg-gray-50 p-4 rounded-lg border border-gray-200">
                     <div className="flex justify-between text-xs text-gray-500 mb-2">
                       <span>Amount Paid:</span> <span className="font-bold text-brand">₹ {Number(formData.advancePaid||0).toLocaleString()}</span>
                     </div>
                     <div className="border-t border-gray-200 my-2"></div>
                     <div className="flex justify-between text-sm font-bold text-gray-800">
                       <span>Balance Pending:</span> <span className="text-red-500">₹ {Number(balance).toLocaleString()}</span>
                     </div>
                  </div>
                </div>

                <div className="absolute bottom-12 left-12 right-12">
                  <div className="pt-8 border-t border-gray-200 flex justify-between items-end mb-4">
                    <div className="flex items-center">
                      <img src={sealImg} alt="Seal" className="h-24 mix-blend-multiply opacity-90" />
                    </div>
                    <div className="text-center relative mr-8">
                      <img src={signImg} alt="Signature" className="h-16 absolute -top-12 left-1/2 -translate-x-1/2 mix-blend-multiply" />
                      <div className="w-48 border-b border-gray-800 mb-2 mx-auto"></div>
                      <p className="font-bold text-xs text-gray-800 uppercase tracking-wider text-center">Authorized Signature</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 italic text-center w-full">This is a computer-generated receipt.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                  <th className="p-4 font-semibold">Receipt No</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Student Name</th>
                  <th className="p-4 font-semibold">Course</th>
                  <th className="p-4 font-semibold">Amount Paid</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {receipts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-400">No receipts found.</td>
                  </tr>
                ) : (
                  receipts.map(receipt => (
                    <tr key={receipt._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-brand">{receipt.receiptNumber || `UPS...`}</td>
                      <td className="p-4 text-sm text-gray-600">{new Date(receipt.date).toLocaleDateString('en-GB')}</td>
                      <td className="p-4 font-bold text-gray-800">{receipt.studentName}</td>
                      <td className="p-4 text-sm text-gray-600">{receipt.course}</td>
                      <td className="p-4 font-semibold">₹{Number(receipt.advancePaid || 0).toLocaleString()}</td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        <button 
                          onClick={() => {
                            setFormData({
                              receiptNumber: receipt.receiptNumber,
                              date: receipt.date ? receipt.date.split('T')[0] : new Date().toISOString().split('T')[0],
                              studentName: receipt.studentName,
                              address: receipt.address || '',
                              course: receipt.course,
                              days: receipt.days || '',
                              totalAmount: receipt.totalAmount || '',
                              previouslyPaid: receipt.previouslyPaid || 0,
                              advancePaid: receipt.advancePaid || '',
                              leadId: receipt.leadId || ''
                            });
                            setEditingReceiptId(receipt._id);
                            setIsEditing(true);
                            setActiveTab('create');
                          }}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-sm font-bold transition-colors"
                        >
                          <Edit2 size={16} /> Edit
                        </button>

                        <button 
                          onClick={() => generatePDF(`history-${receipt._id}`, receipt.receiptNumber || receipt.studentName)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-bold transition-colors"
                        >
                          <Download size={16} /> PDF
                        </button>
                        
                        {/* Hidden Template for PDF Generation from History */}
                        <div id={`receipt-template-history-${receipt._id}`} style={{position: 'absolute', left: '-9999px', top: 0}}>
                          <div className="bg-white w-[800px] p-12 relative min-h-[1000px] text-left">
                            {/* Header */}
                            <div className="flex justify-between items-start border-b-2 border-brand pb-6 mb-8 text-left">
                              <div className="text-left">
                                <img src="/logo.png" alt="Upsera" className="h-14 mb-4" />
                                <p className="text-gray-500 text-xs">237/9, Pollachi Main Rd, SIDCO Post,</p>
                                <p className="text-gray-500 text-xs">Rettiyar Colony, Coimbatore, Tamil Nadu 641021</p>
                                <p className="text-gray-500 text-xs mt-1">Phone: +91 93605 14241</p>
                                <p className="text-gray-500 text-xs">Email: upseraacademy@gmail.com</p>
                              </div>
                              <div className="text-right">
                                <h1 className="text-3xl font-black text-brand tracking-wider uppercase mb-2">RECEIPT</h1>
                                <p className="text-gray-800 text-sm font-bold">NO: <span className="font-normal text-gray-500">{receipt.receiptNumber || '-'}</span></p>
                                <p className="text-gray-800 text-sm font-bold">DATE: <span className="font-normal text-gray-500">{new Date(receipt.date).toLocaleDateString('en-GB')}</span></p>
                              </div>
                            </div>
                            
                            {/* Client Details */}
                            <div className="mb-10 text-left">
                              <h3 className="text-brand font-bold uppercase tracking-wider mb-2 text-sm">Receipt To:</h3>
                              <p className="text-xl font-bold text-gray-900">{receipt.studentName}</p>
                              <p className="text-gray-500 text-sm mt-1 whitespace-pre-wrap">{receipt.address || '-'}</p>
                            </div>

                            {/* Table */}
                            <table className="w-full mb-10 border-collapse text-left">
                              <thead>
                                <tr className="bg-brand text-white text-xs uppercase tracking-wider">
                                  <th className="p-3 text-left font-bold w-1/2">Course Description</th>
                                  <th className="p-3 text-center font-bold">Duration</th>
                                  <th className="p-3 text-right font-bold">Amount Paid</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-b border-gray-200">
                                  <td className="p-4 text-gray-800 font-medium text-left">
                                    <div className="font-bold text-sm">{receipt.course}</div>
                                    <div className="text-xs text-gray-500 mt-1">Professional Training Program</div>
                                  </td>
                                  <td className="p-4 text-center text-sm text-gray-600">{receipt.days || '-'}</td>
                                  <td className="p-4 text-right font-bold text-gray-800">₹ {receipt.advancePaid ? Number(receipt.advancePaid).toLocaleString() : '0'}</td>
                                </tr>
                                <tr>
                                  <td colSpan="2" className="p-4 text-right font-bold text-gray-600 uppercase text-xs tracking-wider">Total Amount Received</td>
                                  <td className="p-4 text-right font-black text-gray-900 text-lg">₹ {receipt.advancePaid ? Number(receipt.advancePaid).toLocaleString() : '0'}</td>
                                </tr>
                              </tbody>
                            </table>
                            
                            {/* Totals & T&C */}
                            <div className="flex justify-between items-start mt-8 text-left gap-8">
                              <div className="w-2/3 text-left">
                                <h4 className="text-brand font-bold text-sm uppercase mb-2">Terms & Conditions</h4>
                                <ul className="text-[10px] text-gray-500 list-disc pl-4 space-y-1 text-left">
                                  <li>Admission fee and advance payments are non-refundable.</li>
                                  <li>The remaining balance must be paid before the completion of the course or as per the agreed installment schedule.</li>
                                  <li>Upsera reserves the right to suspend classes for students with overdue fees.</li>
                                  <li>Certificate will be issued only upon successful completion of the course and full payment of fees.</li>
                                </ul>
                              </div>
                              
                              <div className="w-1/3 bg-gray-50 p-4 rounded-lg border border-gray-200">
                                 <div className="flex justify-between text-xs text-gray-500 mb-2">
                                   <span>Amount Paid:</span> <span className="font-bold text-brand">₹ {Number(receipt.advancePaid||0).toLocaleString()}</span>
                                 </div>
                                 <div className="border-t border-gray-200 my-2"></div>
                                 <div className="flex justify-between text-sm font-bold text-gray-800">
                                   <span>Balance Pending:</span> <span className="text-red-500">₹ {Number(receipt.balance||0).toLocaleString()}</span>
                                 </div>
                              </div>
                            </div>

                            <div className="absolute bottom-12 left-12 right-12">
                              <div className="pt-8 border-t border-gray-200 flex justify-between items-end mb-4">
                                <div className="flex items-center">
                                  <img src={sealImg} alt="Seal" className="h-24 mix-blend-multiply opacity-90" />
                                </div>
                                <div className="text-center relative mr-8">
                                  <img src={signImg} alt="Signature" className="h-16 absolute -top-12 left-1/2 -translate-x-1/2 mix-blend-multiply" />
                                  <div className="w-48 border-b border-gray-800 mb-2 mx-auto"></div>
                                  <p className="font-bold text-xs text-gray-800 uppercase tracking-wider text-center">Authorized Signature</p>
                                </div>
                              </div>
                              <p className="text-[10px] text-gray-400 italic text-center w-full">This is a computer-generated receipt.</p>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={(page) => setCurrentPage(page)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Receipts;
