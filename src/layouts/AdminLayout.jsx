import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Receipt, Wallet, LogOut, GraduationCap } from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Accounts', path: '/admin/accounts', icon: <Wallet size={20} /> },
    { name: 'Receipts', path: '/admin/receipts', icon: <Receipt size={20} /> },
    { name: 'Leads', path: '/admin/leads', icon: <Users size={20} /> },
    { name: 'Students', path: '/admin/students', icon: <GraduationCap size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-brand text-white flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-brand-light/30">
          <img src="/logo.png" alt="Upsera Admin" className="h-16 brightness-0 invert object-contain" />
          <p className="mt-2 text-sm font-semibold text-gray-300">Admin Panel</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                location.pathname.startsWith(item.path) 
                  ? 'bg-white/20 font-bold shadow-inner' 
                  : 'hover:bg-white/10 hover:translate-x-1 opacity-80 hover:opacity-100'
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        
        <div className="p-4 border-t border-brand-light/30">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-100 hover:text-red-50 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white shadow-sm z-10 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {navItems.find(i => location.pathname.startsWith(i.path))?.name || 'Dashboard'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold">
              A
            </div>
            <span className="font-semibold text-gray-700">Admin</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
