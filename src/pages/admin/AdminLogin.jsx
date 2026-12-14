import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Ensure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 relative overflow-hidden">
      <div className="brand-glow glow-1 opacity-50"></div>
      <div className="brand-glow glow-3 opacity-50"></div>
      
      <div className="max-w-md w-full bg-white rounded-[32px] shadow-2xl p-8 relative z-10">
        <div className="flex justify-center mb-8">
          <img src="/logo.png" alt="Upsera" className="h-16" />
        </div>
        
        <h2 className="text-2xl font-black text-center text-gray-900 mb-8">Admin Access</h2>
        
        {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm font-semibold text-center border border-red-100">{error}</div>}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800"
              placeholder="Enter admin username"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800"
              placeholder="••••••••"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-4 bg-brand text-white rounded-2xl font-bold shadow-lg hover:bg-brand-light hover:-translate-y-1 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? 'Authenticating...' : 'Login to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;

