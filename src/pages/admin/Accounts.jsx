import React, { useState, useEffect } from 'react';
import api from '../../api';
import { IndianRupee, TrendingUp, TrendingDown, PlusCircle, Trash2 } from 'lucide-react';
import Pagination from '../../components/Pagination';

const Accounts = () => {
  const [activeTab, setActiveTab] = useState('receipts');
  const [receipts, setReceipts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, profit: 0 });
  
  // Payment Modal State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  
  // Transaction Form State
  const [txForm, setTxForm] = useState({ type: 'Income', amount: '', description: '' });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Reset page when tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [activeTab, currentPage]);

  const fetchData = async () => {
    try {
      if (activeTab === 'receipts') {
        const res = await api.get(`/leads?hasBalance=true&page=${currentPage}&limit=15`);
        if (res.data.data) {
          setReceipts(res.data.data);
          setTotalPages(res.data.totalPages);
        } else {
          // Fallback if backend not updated
          const enrolledWithBalance = (res.data || []).filter(l => 
            l.leadStage === 'Enrolled' && ((l.fullAmount || 0) - (l.advanceAmount || 0)) > 0
          );
          setReceipts(enrolledWithBalance);
        }
      } else {
        const txRes = await api.get(`/accounts/transactions?page=${currentPage}&limit=15`);
        if (txRes.data.data) {
          setTransactions(txRes.data.data);
          setTotalPages(txRes.data.totalPages);
        } else {
          setTransactions(txRes.data || []);
        }
      }
      
      const sumRes = await api.get('/accounts/summary');
      setSummary(sumRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if(window.confirm('Are you sure you want to delete this transaction? If it is a receipt payment, the ENTIRE RECEIPT and its records will be permanently deleted.')) {
      try {
        await api.delete(`/accounts/transactions/${id}`);
        fetchData();
      } catch (err) {
        alert('Error deleting transaction.');
      }
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/receipts/${selectedReceipt._id}/pay`, {
        amount: Number(paymentAmount),
        notes: 'Installment'
      });
      alert('Payment added successfully!');
      setShowPaymentModal(false);
      setPaymentAmount('');
      fetchData();
    } catch (err) {
      alert('Error adding payment');
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      await api.post('/accounts/transaction', txForm);
      alert('Transaction added!');
      setTxForm({ type: 'Income', amount: '', description: '' });
      fetchData();
    } catch (err) {
      alert('Error adding transaction');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Accounts & Finance</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold mb-1">Total Income</p>
            <p className="text-2xl font-black text-gray-900">₹{summary.totalIncome.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
            <TrendingDown size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold mb-1">Total Expenses</p>
            <p className="text-2xl font-black text-gray-900">₹{summary.totalExpense.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-brand p-6 rounded-2xl shadow-lg shadow-brand/20 flex items-center gap-4 text-white">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
            <IndianRupee size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-300 font-semibold mb-1">Net Profit</p>
            <p className="text-2xl font-black">₹{summary.profit.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          <button 
            className={`flex-1 py-4 font-semibold transition-colors ${activeTab === 'receipts' ? 'bg-gray-50 text-brand border-b-2 border-brand' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('receipts')}
          >
            Pending Receipt Payments
          </button>
          <button 
            className={`flex-1 py-4 font-semibold transition-colors ${activeTab === 'transactions' ? 'bg-gray-50 text-brand border-b-2 border-brand' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('transactions')}
          >
            Income / Expenses
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'receipts' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-gray-500 text-sm border-b border-gray-100">
                    <th className="pb-4 font-semibold">Student Name</th>
                    <th className="pb-4 font-semibold">Course</th>
                    <th className="pb-4 font-semibold text-right">Total Fee</th>
                    <th className="pb-4 font-semibold text-right">Paid</th>
                    <th className="pb-4 font-semibold text-right">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {receipts.length === 0 ? (
                    <tr><td colSpan="5" className="py-8 text-center text-gray-400">No pending balances.</td></tr>
                  ) : (
                    receipts.map(r => (
                      <tr key={r._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 font-bold text-gray-800">{r.name}</td>
                        <td className="py-4 text-sm text-gray-600">{r.courseInterested}</td>
                        <td className="py-4 text-right font-semibold">₹{(r.fullAmount || 0).toLocaleString()}</td>
                        <td className="py-4 text-right font-semibold text-green-600">₹{(r.advanceAmount || 0).toLocaleString()}</td>
                        <td className="py-4 text-right font-bold text-red-500">₹{((r.fullAmount || 0) - (r.advanceAmount || 0)).toLocaleString()}</td>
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
          )}

          {activeTab === 'transactions' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl border border-gray-100 h-fit">
                <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2"><PlusCircle size={20}/> Add Transaction</h3>
                <form onSubmit={handleAddTransaction} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Type</label>
                    <select 
                      value={txForm.type} onChange={e => setTxForm({...txForm, type: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 outline-none focus:border-brand"
                    >
                      <option value="Income">Income</option>
                      <option value="Expense">Expense</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Amount (₹)</label>
                    <input 
                      type="number" required min="1"
                      value={txForm.amount} onChange={e => setTxForm({...txForm, amount: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                    <textarea 
                      required rows="3"
                      value={txForm.description} onChange={e => setTxForm({...txForm, description: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 outline-none focus:border-brand resize-none"
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-black transition-colors">
                    Save Transaction
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="lg:col-span-2 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-gray-500 text-sm border-b border-gray-100">
                      <th className="pb-4 font-semibold">Date</th>
                      <th className="pb-4 font-semibold">Description</th>
                      <th className="pb-4 font-semibold text-right">Amount</th>
                      <th className="pb-4 font-semibold text-right w-16"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(t => (
                      <tr key={t._id} className="border-b border-gray-50">
                        <td className="py-4 text-sm text-gray-500">{new Date(t.date).toLocaleDateString()}</td>
                        <td className="py-4 font-medium text-gray-800">{t.description}</td>
                        <td className={`py-4 font-bold text-right ${t.type === 'Income' ? 'text-green-600' : 'text-red-500'}`}>
                          {t.type === 'Income' ? '+' : '-'} ₹{t.amount.toLocaleString()}
                        </td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleDeleteTransaction(t._id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                            title="Delete Transaction"
                          >
                            <Trash2 size={18} />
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
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Add Installment</h3>
            <p className="text-gray-500 mb-6">For <span className="font-bold text-gray-800">{selectedReceipt.studentName}</span> ({selectedReceipt.course})</p>
            
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-bold flex justify-between">
              <span>Current Balance:</span>
              <span>₹{selectedReceipt.balance.toLocaleString()}</span>
            </div>

            <form onSubmit={handleAddPayment} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Amount (₹)</label>
                <input 
                  type="number" required min="1" max={selectedReceipt.balance}
                  value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)}
                  className="w-full px-4 py-4 text-lg font-bold rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Enter amount paid"
                />
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setShowPaymentModal(false)} className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-4 bg-brand text-white rounded-xl font-bold shadow-lg hover:bg-brand-light transition-colors">
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accounts;

