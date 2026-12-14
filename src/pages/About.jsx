import MobileNavigation from '../components/MobileNavigation';
import { AboutCounselling, AboutLearning } from '../components/PublicDesignSections';
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Eye, Lightbulb, Globe, BadgeCheck, Sparkles } from 'lucide-react';
import Footer from '../components/Footer';
import './About.css';

import sasiImg from '../assets/team/sasi-prakash.png';
import prabakaranImg from '../assets/team/prabakaran.png';
import subramaniImg from '../assets/team/subramanii.png';
import ranjithImg from '../assets/team/Ranjith.png';

const About = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const teamMembers = [
    { 
      name: 'Sasiprakash', 
      role: 'Founder & CEO', 
      badge: '★ Executive Mentor',
      skills: ['Strategic Growth', '120+ Hiring Partners', 'Leadership'],
      focus: 'Institutional vision, corporate hiring alliances, and executive career guidance.',
      img: sasiImg,
      linkedin: 'http://linkedin.com/in/sasiprakash-a-7610ba282'
    },
    { 
      name: 'Prabakaran', 
      role: 'Digital Marketing & Growth', 
      badge: 'Performance Lead',
      skills: ['Google & Meta Ads', 'SEO Growth Audits', 'Conversion Funnels'],
      focus: 'Live client ad budgets, ROI optimization, conversion tracking, and search domination.',
      img: prabakaranImg,
      linkedin: 'https://www.linkedin.com/in/prabakaran-p-mba-baandmarketing?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    },
    { 
      name: 'Subramani', 
      role: 'Full Stack Web Developer', 
      badge: 'Full Stack Mentor',
      skills: ['MERN Stack Apps', 'Cloud APIs', 'Scalable Architecture'],
      focus: 'Full stack web application development, cloud deployment, and scalable software architecture.',
      img: subramaniImg,
      linkedin: 'https://www.linkedin.com/in/subramani-s-12b78928b/'
    },
    { 
      name: 'Ranjith Kumar', 
      role: 'Video Editing & Motion Graphics', 
      badge: 'Creative Mentor',
      skills: ['Cinematic Video', 'Motion Graphics', 'Premiere & After Effects'],
      focus: 'Video editing, motion graphics, brand storytelling, and visual post-production reels.',
      img: ranjithImg,
      linkedin: 'https://www.linkedin.com/in/ranjith-kumar-r-321630286?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    }
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800 overflow-hidden relative">
      {/* Ambient Brand Glows (Same as Home Page) */}
      <div className="brand-glow glow-1"></div>
      <div className="brand-glow glow-2"></div>
      <div className="brand-glow glow-3"></div>
      <div className="brand-glow glow-4"></div>
      
      {/* Mobile Sidebar Menu */}
      <MobileNavigation open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <span className="font-bold text-brand text-xl">Menu</span>
            <button aria-label="Close menu" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-brand bg-gray-50 p-2 rounded-lg transition">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-6 text-lg font-semibold text-gray-700">
            <Link to="/" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>About us</Link>
            <Link to="/course" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Courses</Link>
            <Link to="/contact" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="h-px bg-gray-100 my-2"></div>
            <button className="bg-brand text-white py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md">
              Enroll Now
            </button>
          </nav>
      </MobileNavigation>

      {/* Custom Header using Home.css styling */}
      <header className="custom-header">
        <div className="logo-container">
          <Link to="/">
            <img src="/redesign-home/logo-white.png" alt="Upsera Logo" className="custom-logo" />
          </Link>
        </div>
        <nav className="nav-pill hidden md:flex">
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/course">Courses</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
            <a className="academy-header-phone" href="tel:+919360514241">+91 93605 14241</a>
          <button className="btn-enroll hidden md:block">
            Enroll Now
          </button>
          <button aria-label="Open menu" aria-controls="mobile-navigation" aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-brand p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-gray-200 transition">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Premium Hero Section */}
      <section className="academy-banner">
          <div className="academy-eyebrow">About Upsera</div>
          <h1>Empowering <br/>
                Digital Leaders</h1>
          <p>We're on a mission to bridge the digital skills gap and help individuals unlock their true potential in a fast-paced, tech-driven world.</p>
          <span className="banner-notch-label"><span aria-hidden="true">✦</span> How It Started</span>
        </section>

      {/* Our Story Section */}
      <section id="our-story" className="py-20 md:py-32 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand mb-6">How It Started</h2>
            <div className="w-24 h-1.5 bg-brand mx-auto rounded-full"></div>
          </div>
          
          <div className="academy-story-grid">
            {/* Block 1 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-16 items-start">
              <div className="w-full md:w-1/3">
                <Eye className="story-card-icon" size={20} aria-hidden="true" />
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-brand pl-5 mt-1">The Observation</h3>
              </div>
              <div className="w-full md:w-2/3">
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                  Upsera was born out of a simple observation: while the digital landscape was evolving at breakneck speed, traditional education systems were struggling to keep pace. We saw countless talented individuals with the passion to succeed, but without access to the practical, industry-aligned skills needed to thrive in modern careers.
                </p>
              </div>
            </div>

            {/* Block 2 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-16 items-start">
              <div className="w-full md:w-1/3">
                <Lightbulb className="story-card-icon" size={20} aria-hidden="true" />
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-brand pl-5 mt-1">The Inception</h3>
              </div>
              <div className="w-full md:w-2/3">
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                  In 2021, a small group of industry experts and educators came together with a vision to create a learning platform that bridges this gap. We wanted to build more than just a course catalog—we wanted to build a community where hands-on experience meets expert mentorship.
                </p>
              </div>
            </div>

            {/* Block 3 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-16 items-start">
              <div className="w-full md:w-1/3">
                <Globe className="story-card-icon" size={20} aria-hidden="true" />
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-brand pl-5 mt-1">The Impact</h3>
              </div>
              <div className="w-full md:w-2/3">
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                  Today, Upsera has grown into a leading digital skills academy. We are constantly innovating our curriculum and pushing the boundaries of online education. By empowering thousands of students to transition into rewarding careers in digital marketing, software &amp; app development, UI/UX &amp; graphic design, personal branding, and video editing, we are building a brighter future for the global workforce.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AboutLearning />

      {/* Our Team Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 relative z-10 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/60 border-t border-slate-100 overflow-hidden">
        {/* Ambient Subtle Glow Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-80 h-80 bg-brand/5 rounded-full blur-3xl" />
          <div className="absolute top-10 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs md:text-sm font-black tracking-wider uppercase mb-3 shadow-sm">
              <Sparkles size={14} className="text-brand-light animate-pulse" />
              <span>Industry Practitioners & Mentorship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand tracking-tight mb-4">
              Meet The Mentors Guiding Your Career
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium">
              Learn directly from active industry specialists executing real-world campaigns, engineering production AI applications, and directing commercial media.
            </p>
          </div>

          {/* Mentors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="group relative flex flex-col bg-white rounded-[26px] p-4 sm:p-5 border border-slate-200/90 shadow-[0_10px_30px_rgba(38,34,98,0.05)] hover:shadow-[0_22px_45px_rgba(38,34,98,0.16)] hover:-translate-y-2 transition-all duration-400 ease-out overflow-hidden"
              >
                {/* Ambient Card Hover Glow */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 group-hover:scale-150 transition-all duration-500 pointer-events-none" />

                {/* Portrait Frame */}
                <div className="relative w-full aspect-[4/4.3] rounded-[20px] overflow-hidden mb-4 bg-gradient-to-b from-indigo-50/60 via-slate-50 to-indigo-100/30 border border-slate-100 shadow-inner">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Top Badge Pill */}
                  <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black tracking-wider text-brand shadow-sm border border-white/80 uppercase">
                    {member.badge}
                  </div>

                  {/* Floating LinkedIn Button */}
                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md text-[#0077b5] flex items-center justify-center shadow-md hover:bg-[#0077b5] hover:text-white transition-all duration-300 transform hover:scale-115 active:scale-95"
                      title={`${member.name}'s LinkedIn Profile`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}

                  {/* 1:1 Live Lab Mentor Radar Indicator */}
                  <div className="absolute bottom-2.5 left-2.5 z-10 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-white/10">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    <span>1:1 Lab Mentor</span>
                  </div>

                  {/* Subtle Portrait Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none opacity-40 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                {/* Mentor Details */}
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-brand transition-colors duration-300">
                      {member.name}
                    </h3>
                    <BadgeCheck size={18} className="text-brand shrink-0" />
                  </div>

                  <p className="text-xs font-black uppercase tracking-wider text-brand-light mb-2">
                    {member.role}
                  </p>

                  <p className="text-[12px] text-gray-600 leading-relaxed font-normal mb-3 min-h-[36px]">
                    {member.focus}
                  </p>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 mt-auto">
                    {member.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 group-hover:bg-brand/5 group-hover:text-brand border border-slate-100 transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Bottom Progress Line Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-brand-light to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
              </div>
            ))}
          </div>

          {/* Mentorship Trust Metric Strip */}
          <div className="mt-12 md:mt-16 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 text-center">
              <div className="p-2 sm:p-3">
                <div className="text-brand font-black text-xl sm:text-2xl">70% Practical</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Live Hands-On Lab Drills</div>
              </div>
              <div className="p-2 sm:p-3">
                <div className="text-brand font-black text-xl sm:text-2xl">Real Projects</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Client-Grade Portfolio Pieces</div>
              </div>
              <div className="p-2 sm:p-3">
                <div className="text-brand font-black text-xl sm:text-2xl">100% Placement</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">120+ Corporate Hiring Network</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team-strip" aria-label="Upsera team">
        <img src="/about-hero-girl.jpg" alt="Upsera Team" />
        <div><strong>10,000+ Students Trained</strong><span>Global Reach</span></div>
        <div className="about-team-links">
          <Link to="/contact">Join Our Team</Link>
          <a href="#our-story">Our Culture</a>
        </div>
      </section>
      <AboutCounselling />
      <Footer />
    </div>
  );
};

export default About;
