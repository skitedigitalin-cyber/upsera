import React, { useState, useEffect } from 'react';
import api from '../../api';
import { PlusCircle, Search, Eye, Filter } from 'lucide-react';
import LeadDetailsModal from '../../components/LeadDetailsModal';
import Pagination from '../../components/Pagination';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    fetchStudents();
  }, [currentPage, searchQuery]); // Refetch when page or search changes

  const fetchStudents = async () => {
    try {
      const res = await api.get(`/leads?stage=Enrolled&page=${currentPage}&limit=15&search=${searchQuery}`);
      if (res.data.data) {
        setStudents(res.data.data);
        setTotalPages(res.data.totalPages);
        setTotalRecords(res.data.totalRecords);
      } else {
        // Fallback if old route
        const enrolled = (res.data || []).filter(lead => lead.leadStage === 'Enrolled');
        setStudents(enrolled);
        setTotalRecords(enrolled.length);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // filteredStudents is no longer needed since it's server-side, but we map over students directly
  const displayStudents = students;

  return (
    <div className="flex flex-col h-full bg-gray-50/50 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Students Directory</h1>
          <p className="text-gray-500 mt-1">Manage enrolled students and view their details</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between mb-6">
        <div className="relative w-96">
          <input 
            type="text" 
            placeholder="Search by name, phone, or course..." 
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset to page 1 on new search
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand"
          />
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-sm font-bold bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
          <Filter size={16} /> Total Students: {totalRecords}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white rounded-xl shadow-sm border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Phone / WhatsApp</th>
              <th className="p-4 font-semibold">Course</th>
              <th className="p-4 font-semibold">Location</th>
              <th className="p-4 font-semibold">Total Fee</th>
              <th className="p-4 font-semibold">Total Paid</th>
              <th className="p-4 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {displayStudents.length === 0 ? (
              <tr><td colSpan="7" className="p-8 text-center text-gray-400">No students found.</td></tr>
            ) : displayStudents.map(student => (
              <tr 
                key={student._id} 
                className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="p-4 font-bold text-gray-800">{student.name}</td>
                <td className="p-4 text-sm text-gray-600">
                  <div>{student.phoneNumber}</div>
                  <div className="text-xs text-gray-400">{student.whatsappNumber}</div>
                </td>
                <td className="p-4 text-sm font-semibold text-brand">{student.courseInterested}</td>
                <td className="p-4 text-sm text-gray-600">{student.location || '-'}</td>
                <td className="p-4 text-sm font-bold text-gray-700">₹{student.fullAmount || 0}</td>
                <td className="p-4 text-sm font-bold text-green-600">₹{student.advanceAmount || 0}</td>
                <td className="p-4 text-center">
                  <button 
                    onClick={() => { setSelectedStudent(student); setIsModalOpen(true); }}
                    className="p-2 text-gray-400 hover:text-brand bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-all"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={(page) => setCurrentPage(page)} 
        />
      </div>

      {/* Detail Modal Placeholder */}
      {isModalOpen && selectedStudent && (
        <LeadDetailsModal lead={selectedStudent} onClose={() => { setIsModalOpen(false); fetchStudents(); }} />
      )}
    </div>
  );
};

export default Students;
