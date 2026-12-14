import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand text-white pt-16 md:pt-20 pb-8 md:pb-10 px-6 md:px-12 rounded-t-[40px] md:rounded-t-[60px] mt-4 md:mt-12 relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12 md:mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img src="/logo.png" alt="Upsera Logo" className="h-36 md:h-32 brightness-0 invert mb-6" />
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
              Empowering the next generation of professionals with cutting-edge digital skills, practical knowledge, and industry-ready expertise.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-brand transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-brand transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-brand transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-brand transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.015 3.015 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Mobile Grid Wrapper for Columns 2 & 3 */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4 md:gap-16">
            
            {/* Column 2: Quick Links */}
            <div className="flex flex-col md:pl-12">
              <h4 className="font-bold mb-6 md:mb-8 text-lg md:text-xl tracking-wide">Explore</h4>
              <ul className="flex flex-col gap-4 md:gap-5 text-sm md:text-base text-gray-300">
                <li><Link to="/" className="hover:text-white transition flex items-center gap-2"><span className="text-white/30">→</span> Home</Link></li>
                <li><Link to="/course" className="hover:text-white transition flex items-center gap-2"><span className="text-white/30">→</span> Courses</Link></li>
                <li><Link to="/about" className="hover:text-white transition flex items-center gap-2"><span className="text-white/30">→</span> About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white transition flex items-center gap-2"><span className="text-white/30">→</span> Contact Us</Link></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="flex flex-col">
              <h4 className="font-bold mb-6 md:mb-8 text-lg md:text-xl tracking-wide">Contact Info</h4>
              <div className="flex flex-col gap-5 md:gap-6 text-sm md:text-base text-gray-300">
                <div className="flex items-start gap-3 group cursor-pointer hover:text-white transition">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg md:rounded-xl group-hover:bg-white group-hover:text-brand transition flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <p className="leading-relaxed pt-1">
                    237/9, Pollachi Main Rd, SIDCO Post,<br/>
                    Rettiyar Colony, Coimbatore, Tamil Nadu 641021
                  </p>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer hover:text-white transition">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg md:rounded-xl group-hover:bg-white group-hover:text-brand transition flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <p>+91 93605 14241</p>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer hover:text-white transition break-all">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg md:rounded-xl group-hover:bg-white group-hover:text-brand transition flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <p>upseraacademy@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright Divider */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4 md:gap-0">
          <p className="order-2 md:order-1">© 2026 Upsera. All rights reserved.</p>
          <p className="order-1 md:order-2 text-center">
            Designed & Developed By <a href="https://skitedigital.in" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-semibold transition">Skite</a>
          </p>
          <div className="flex gap-6 order-3 mt-2 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
