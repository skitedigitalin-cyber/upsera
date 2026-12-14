import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="pdf-footer bg-brand text-white pt-16 md:pt-20 pb-8 md:pb-10 px-6 md:px-12 rounded-t-[40px] md:rounded-t-[60px] mt-4 md:mt-12 relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="pdf-footer-columns grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12 md:mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img src="/redesign-home/logo-white.png" alt="Upsera Logo" className="pdf-footer-logo mb-6" />
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
              Empowering the next generation of professionals with cutting-edge digital skills, practical knowledge, and industry-ready expertise.
            </p>
            <div className="footer-contact-actions">
              <a href="tel:+919360514241">Call academy</a>
              <a href="mailto:upseraacademy@gmail.com">Email academy</a>
            </div>
          </div>

          {/* Mobile Grid Wrapper for Columns 2 & 3 */}
          <div className="pdf-footer-links md:col-span-2 grid grid-cols-2 gap-4 md:gap-16">
            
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

            <div className="pdf-footer-courses">
              <h4>Courses</h4>
              <ul>
                <li><Link to="/digital-marketing-course-in-coimbatore/">Digital Marketing Course in Coimbatore</Link></li>
                <li><Link to="/full-stack-course-in-coimbatore/">Full Stack Course in Coimbatore</Link></li>
                <li><Link to="/video-editing-course-in-coimbatore/">Video Editing Course in Coimbatore</Link></li>
                <li><Link to="/app-development-course-in-coimbatore/">App Development Course in Coimbatore</Link></li>
                <li><Link to="/personal-branding-strategy-course-in-coimbatore/">Personal Branding Strategy Course in Coimbatore</Link></li>
                <li><Link to="/ui-ux-designer-course-in-coimbatore/">UI UX Designer Course in Coimbatore</Link></li>
                <li><Link to="/graphic-design-course-in-coimbatore/">Graphic Design Course in Coimbatore</Link></li>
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

        <img className="pdf-footer-word" src="/redesign-home/footer-word.jpg" alt="" width="938" height="213" />
        {/* Copyright Divider */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4 md:gap-0">
          <p className="order-2 md:order-1">© 2026 Upsera. All rights reserved.</p>
          <p className="order-1 md:order-2 text-center">
            Designed & Developed By <a href="https://skitedigital.in" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-semibold transition">Skite</a>
          </p>
          <div className="flex gap-6 order-3 mt-2 md:mt-0">
            <a href="mailto:upseraacademy@gmail.com?subject=Privacy%20Policy%20request" className="hover:text-white transition">Request Privacy Policy</a>
            <a href="mailto:upseraacademy@gmail.com?subject=Terms%20of%20Service%20request" className="hover:text-white transition">Request Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
