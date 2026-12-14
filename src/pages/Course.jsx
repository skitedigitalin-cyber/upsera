import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Award, 
  MonitorPlay, 
  Briefcase, 
  Users, 
  ChevronDown, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Search, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Laptop, 
  Code, 
  Video, 
  Zap, 
  GraduationCap, 
  Building2, 
  ShieldCheck, 
  Check,
  TrendingUp,
  SlidersHorizontal,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';

function Course() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formStatus, setFormStatus] = useState('idle');
  const [activeCourseModal, setActiveCourseModal] = useState(null);

  // 7 Flagship Upsera Career Programs
  const coursesData = [
    {
      id: "digital-marketing",
      title: "Best AI Digital Marketing Course in Coimbatore",
      shortTitle: "AI Digital Marketing Course",
      category: "marketing",
      categoryLabel: "Digital Marketing & Performance Growth",
      badge: "Flagship Program · 100% Placement Support",
      image: "/courses/digital-marketing.jpg",
      duration: "3 Months (1M Training + 2M Internship)",
      mode: "Classroom Training & Interactive Studio",
      location: "Coimbatore Campus",
      rating: "4.9",
      reviewsCount: "250+",
      desc: "Master full-funnel digital marketing, live Google & Meta ad budget management, technical SEO, AEO/GEO search, and next-gen AI prompt workflows.",
      skills: [
        "Search Engine Optimization (SEO, AEO & GEO)",
        "Google Ads & Performance Max Campaigns",
        "Meta Ads Manager (ROAS Funnels)",
        "Generative AI (ChatGPT-4o, Gemini, Claude)",
        "Web Analytics (GA4) & Tag Manager (GTM)",
        "Social Media & Content Strategy"
      ],
      highlightsPipe: "Project-based assessment | Real agency ad budgets | 10+ Global certifications | 100% Placement Support",
      detailsUrl: "/digital-marketing-course-in-coimbatore/",
      level: "Beginner to Advanced",
      nextBatch: "Upcoming Batch Starting Monday",
      accentGlow: "from-blue-600/20 to-indigo-600/20"
    },
    {
      id: "full-stack",
      title: "Full Stack Web Development & Cloud Architecture",
      shortTitle: "Full Stack Web Development",
      category: "tech",
      categoryLabel: "Software & Web Development",
      badge: "MERN Stack + Next.js + Cloud Architecture",
      image: "/courses/full-stack.jpg",
      duration: "4 Months (2M Training + 2M Live Projects)",
      mode: "Classroom & Hands-on Lab",
      location: "Coimbatore Campus",
      rating: "4.9",
      reviewsCount: "190+",
      desc: "Comprehensive software engineering program mastering React, Next.js, Node.js, Express, MongoDB, PostgreSQL, REST/GraphQL APIs, Docker, and AWS deployment.",
      skills: [
        "React.js & Next.js 15 (App Router)",
        "Node.js & Express REST APIs",
        "PostgreSQL & MongoDB Databases",
        "Tailwind CSS & Modern State Architecture",
        "Docker & Cloud Deployment (AWS)",
        "Git, CI/CD & Production Testing"
      ],
      highlightsPipe: "Build 5 production full-stack apps | Cloud infrastructure deployment | Code review by tech leads | Guaranteed placement interviews",
      detailsUrl: "/full-stack-course-in-coimbatore/",
      level: "Beginner to Production Engineer",
      nextBatch: "New Cohort Enrolling Now",
      accentGlow: "from-indigo-600/20 to-cyan-600/20"
    },
    {
      id: "video-editing",
      title: "Professional Video Editing & Motion Graphics Course",
      shortTitle: "Video Editing & Motion Graphics",
      category: "creative",
      categoryLabel: "Media, Editing & Post-Production",
      badge: "Cinema-Grade Premiere Pro & After Effects",
      image: "/courses/video-editing.jpg",
      duration: "3 Months (1M Intensive + 2M Studio Projects)",
      mode: "Studio Lab in Coimbatore",
      location: "Coimbatore Studio",
      rating: "4.9",
      reviewsCount: "165+",
      desc: "Master cinematic video editing, storytelling pacing, sound design, VFX composite shots, typography animation, and commercial reel creation for top brands.",
      skills: [
        "Adobe Premiere Pro CC Mastery",
        "After Effects Motion Graphics & VFX",
        "DaVinci Resolve Color Grading",
        "Audio Mixing, EQ & Foley Sound Design",
        "Viral Commercial Reel & YouTube Pacing",
        "3D Camera Tracking & Title Animations"
      ],
      highlightsPipe: "Studio editing suites | Commercial brand showreel portfolio | Color grading calibration | Agency client placement",
      detailsUrl: "/video-editing-course-in-coimbatore/",
      level: "Beginner to Commercial Editor",
      nextBatch: "Limited Studio Seats per Batch",
      accentGlow: "from-amber-600/20 to-rose-600/20"
    },
    {
      id: "app-development",
      title: "Mobile App Development (Flutter & React Native)",
      shortTitle: "Mobile App Development (Cross-Platform)",
      category: "tech",
      categoryLabel: "Software & Mobile Tech",
      badge: "iOS & Android Cross-Platform Mastery",
      image: "/courses/app-development.jpg",
      duration: "4 Months (2M Core + 2M App Store Launch)",
      mode: "Classroom & Hands-on Lab",
      location: "Coimbatore Campus",
      rating: "4.8",
      reviewsCount: "140+",
      desc: "Build slick, high-performance mobile apps for iOS and Android using Flutter/Dart and React Native, with Firebase backends, offline sync, and App Store releases.",
      skills: [
        "Flutter & Dart UI Framework",
        "React Native & Expo Ecosystem",
        "Firebase Auth, Firestore & Cloud Functions",
        "State Management (Bloc & Redux)",
        "Native Device APIs (Camera, GPS, Push)",
        "Play Store & App Store Deployment"
      ],
      highlightsPipe: "Publish 2 apps to Google Play & App Store | Native hardware integration | Real-time chat & payment gateway | 100% Placement assistance",
      detailsUrl: "/app-development-course-in-coimbatore/",
      level: "Beginner to Mobile Architect",
      nextBatch: "Weekday & Weekend Batches",
      accentGlow: "from-blue-600/20 to-teal-600/20"
    },
    {
      id: "personal-branding",
      title: "Personal Branding & Authority Strategist Program",
      shortTitle: "Personal Branding & Authority Strategist",
      category: "marketing",
      categoryLabel: "Digital Marketing & Brand Authority",
      badge: "Executive & Founder Authority Growth",
      image: "/courses/personal-branding.jpg",
      duration: "8 Weeks (Strategy Masterclass + Live Implementation)",
      mode: "Executive Studio & Strategy Cohort",
      location: "Coimbatore Campus / Hybrid",
      rating: "4.9",
      reviewsCount: "115+",
      desc: "Transform founders, consultants, and creators into recognized industry authorities. Master LinkedIn thought leadership, executive storytelling, ghostwriting, and high-ticket client inbound.",
      skills: [
        "LinkedIn Organic Thought Leadership",
        "Executive Storytelling & Ghostwriting",
        "Personal Brand Visual Identity & Tone",
        "Podcast & Keynote Speaking PR",
        "Content Distribution Architecture",
        "High-Ticket Inbound Client Pipelines"
      ],
      highlightsPipe: "Launch verified personal brand asset kit | 10k+ organic impressions system | Inbound consultation funnel | Founder network access",
      detailsUrl: "/personal-branding-strategy-course-in-coimbatore/",
      level: "Professionals, Founders & Creators",
      nextBatch: "Next Executive Cohort Starting Soon",
      accentGlow: "from-purple-600/20 to-pink-600/20"
    },
    {
      id: "graphic-design",
      title: "Professional Graphic Design & Visual Identity Systems",
      shortTitle: "Professional Graphic Design & Branding",
      category: "creative",
      categoryLabel: "Design & Creative Media",
      badge: "Photoshop + Illustrator + InDesign Masterclass",
      image: "/courses/graphic-design.jpg",
      duration: "3 Months (1M Design Foundation + 2M Agency Lab)",
      mode: "Creative Design Lab in Coimbatore",
      location: "Coimbatore Campus",
      rating: "4.9",
      reviewsCount: "175+",
      desc: "Master graphic design theory, typography, color palettes, brand identity packages, vector illustration, print packaging, and high-converting marketing creatives.",
      skills: [
        "Adobe Photoshop CC Advanced Techniques",
        "Adobe Illustrator Vector Brand Assets",
        "InDesign Editorial & Print Layouts",
        "Brand Guidelines & Visual Identity Manuals",
        "Packaging, Merchandise & Print Production",
        "Creative Ad Creatives & Social Collateral"
      ],
      highlightsPipe: "Complete Behance & Dribbble agency portfolio | Print production workshops | Live brand redesign projects | Agency placement drives",
      detailsUrl: "/graphic-design-course-in-coimbatore/",
      level: "Zero Experience to Agency Designer",
      nextBatch: "Morning & Evening Slots Available",
      accentGlow: "from-pink-600/20 to-rose-600/20"
    },
    {
      id: "ui-ux",
      title: "UI/UX Design & Product Figma Systems",
      shortTitle: "UI/UX Product Design (Figma Systems)",
      category: "creative",
      categoryLabel: "Design & Creative Media",
      badge: "User Research + Design Systems + Interactive Prototypes",
      image: "/courses/ui-ux.jpg",
      duration: "3 Months (Design Thinking + Figma Product Lab)",
      mode: "Classroom & Design Studio",
      location: "Coimbatore Campus",
      rating: "4.9",
      reviewsCount: "210+",
      desc: "Become a product designer who solves real business problems. Master user research, wireframing, interactive prototyping, atomic design systems, and developer handoff in Figma.",
      skills: [
        "User Research, Personas & Journey Maps",
        "Wireframing & Information Architecture",
        "Figma Design Systems & Auto Layout 5.0",
        "High-Fidelity Interactive Prototyping",
        "Usability Testing & Heuristic Evaluation",
        "Design Tokens & Dev Handoff Workflows"
      ],
      highlightsPipe: "Ship 3 comprehensive case studies | Complete Figma component library | Real startup product redesign | Tech product placement support",
      detailsUrl: "/ui-ux-designer-course-in-coimbatore/",
      level: "Beginner to Product Designer",
      nextBatch: "Upcoming Batch Starting Monday",
      accentGlow: "from-violet-600/20 to-indigo-600/20"
    }
  ];

  // Filtering Logic
  const filteredCourses = coursesData.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Handle Lead Form Submission (Web3Forms)
  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.target);
    formData.append("access_key", "4adc6bd7-434f-4489-97c7-9c87eb094cc3");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      if (response.ok) {
        setFormStatus('success');
        e.target.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        alert("Something went wrong. Please try again.");
        setFormStatus('idle');
      }
    } catch (error) {
      alert("Error sending application. Please try again.");
      setFormStatus('idle');
    }
  };

  // Corporate & Agency Recruiter Logos
  const recruiterPartners = [
    { name: "Tech Mahindra", domain: "IT & Services" },
    { name: "Capgemini", domain: "Digital Transformation" },
    { name: "Renault Nissan", domain: "Automotive & R&D" },
    { name: "Wipro", domain: "Enterprise Tech" },
    { name: "ZF Group", domain: "Industrial Tech" },
    { name: "ELROI Solutions", domain: "Software & Digital" },
    { name: "Freshworks Partner", domain: "SaaS CRM" },
    { name: "Zoho Agency Network", domain: "Cloud Ecosystem" },
    { name: "Dentsu Affiliate", domain: "Media & Performance" },
    { name: "GrowthX Agency", domain: "Performance Ads" },
    { name: "Webflow Certified", domain: "Web Design" },
    { name: "HubSpot Certified", domain: "Inbound Marketing" }
  ];

  return (
    <div className="min-h-screen bg-[#f8faff] font-sans text-gray-800 overflow-hidden relative">
      
      {/* Ambient Brand Glows */}
      <div className="brand-glow glow-1" />
      <div className="brand-glow glow-2" />
      <div className="brand-glow glow-3" />
      <div className="brand-glow glow-4" />

      {/* Mobile Sidebar Menu */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[200] transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-[210] transform transition-transform duration-300 ease-in-out flex flex-col ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`} 
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <span className="font-bold text-brand text-xl">Menu</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="text-gray-400 hover:text-brand bg-gray-50 p-2 rounded-lg transition"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-6 text-lg font-semibold text-gray-700">
            <Link to="/" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>About us</Link>
            <Link to="/course" className="text-brand font-bold transition" onClick={() => setIsMobileMenuOpen(false)}>Courses</Link>
            <Link to="/contact" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="h-px bg-gray-100 my-2" />
            <a 
              href="#enquire" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-brand text-white py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md text-center"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      </div>

      {/* Header & Hero Background Container */}
      <div 
        className="w-full bg-top bg-no-repeat [-webkit-mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]"
        style={{ 
          backgroundImage: `url(${courseHeroBg})`, 
          backgroundSize: '100% auto' 
        }}
      >
        {/* Navigation Header */}
        <header className="custom-header">
          <div className="logo-container">
            <Link to="/">
              <img src="/logo.png" alt="Upsera Logo" className="custom-logo" />
            </Link>
          </div>
          <nav className="nav-pill hidden md:flex">
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <Link to="/course" className="active">Courses</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#enquire" className="header-btn hidden sm:inline-flex">
              Enquire Now
            </a>
            <button 
              className="md:hidden text-brand p-2" 
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </header>

        {/* Hero Section (Pumo Inspired Structure in Upsera Brand System) */}
        <section className="relative pt-6 pb-16 md:pt-10 md:pb-24 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-indigo-100 text-brand text-xs font-black tracking-widest uppercase mb-4 shadow-xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Upsera Tech &amp; Marketing Campus</span>
            </div>

            {/* Main Headline (Pumo Inspired Wording in Upsera Typography) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-brand tracking-tight leading-[1.18] mb-4">
              Enhance Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Career Growth</span> &amp; Expand Your Skill Set
            </h1>
            
            {/* Signature Underline */}
            <div className="flex justify-center mb-6">
              <img src={underlineImg} alt="underline" className="w-[220px] object-contain" />
            </div>

            {/* Subtitle */}
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto mb-8">
              Discover our world-class certification programs tailored to advance your career with cutting-edge AI integration, expert practitioners, and flexible classroom learning in Coimbatore.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-12">
              <a
                href="#courses-catalog"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-brand hover:bg-brand-light text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore All 7 Courses</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+919360514241"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-indigo-50/60 border border-slate-200/90 text-brand font-extrabold text-sm sm:text-base shadow-xs hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Phone size={17} className="text-brand-light" />
                <span>Call Admissions: +91 93605 14241</span>
              </a>
            </div>

            {/* 4-Pillar Feature Bar (Pumo Inspired Key Highlights Carousel) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center mb-2.5">
                  <Laptop size={20} />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-gray-900 mb-0.5">
                  Online &amp; Classroom
                </div>
                <div className="text-[11px] text-gray-500 font-medium leading-relaxed">
                  Interactive campus in Coimbatore with hybrid batch flexibility.
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center mb-2.5">
                  <GraduationCap size={20} />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-gray-900 mb-0.5">
                  Beginner to Advanced
                </div>
                <div className="text-[11px] text-gray-500 font-medium leading-relaxed">
                  Step-by-step foundation to production agency deliverables.
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center mb-2.5">
                  <Users size={20} />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-gray-900 mb-0.5">
                  Practitioner Mentors
                </div>
                <div className="text-[11px] text-gray-500 font-medium leading-relaxed">
                  Learn directly from senior agency directors and engineers.
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2.5">
                  <Briefcase size={20} />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-gray-900 mb-0.5">
                  2-Month Internship
                </div>
                <div className="text-[11px] text-gray-500 font-medium leading-relaxed">
                  100% placement support &amp; verified client project letters.
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Accreditations & Quality Assurance Ribbon (Pumo Inspired) */}
      <section className="bg-white border-y border-slate-200/80 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6 text-xs font-bold text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-brand" />
              <span>ISO 9001:2015 Certified Institute</span>
            </div>
            <div className="flex items-center gap-2">
              <Award size={18} className="text-brand" />
              <span>Agency Standard Practical Labs</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>100% Live Ad Accounts &amp; Codebases</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600" />
              <span>Next-Gen AI Integrated Toolchains</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Courses Catalog Section (Pumo Inspired Layout + Upsera Design) */}
      <section className="py-20 scroll-mt-20" id="courses-catalog">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          {/* Catalog Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Upsera Course Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight mb-3">
              Explore Our 7 High-Growth Career Programs
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm font-medium leading-relaxed">
              Every course at Upsera Academy is engineered with 70% practical drills, 1-on-1 industry mentorship, and verified agency internship certification.
            </p>
          </div>

          {/* Interactive Category Filter Tabs + Search Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-3 rounded-2xl border border-slate-200/90 shadow-2xs">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {[
                { id: 'all', label: 'All Courses (7)' },
                { id: 'marketing', label: 'Marketing & Branding' },
                { id: 'tech', label: 'Software & Mobile Tech' },
                { id: 'creative', label: 'Design & Creative Media' }
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-brand text-white shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills or courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200/80 focus:outline-none focus:border-brand focus:bg-white text-gray-800 transition"
              />
            </div>

          </div>

          {/* 3 Flagship Courses Cards Showcase */}
          <div className="space-y-8">
            {filteredCourses.map((course) => (
              <div 
                key={course.id}
                className="bg-white rounded-[28px] border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 overflow-hidden flex flex-col lg:flex-row group"
              >
                {/* Course Visual Banner (Left Side) */}
                <div className="lg:w-5/12 relative min-h-[260px] lg:min-h-full overflow-hidden bg-slate-900">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  {/* Dark Gradient Overlay for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

                  {/* Overlaid Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                      {course.categoryLabel}
                    </span>
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/90 text-white flex items-center gap-1 shadow-sm">
                      <Star size={11} fill="currentColor" />
                      {course.rating} ({course.reviewsCount})
                    </span>
                  </div>

                  {/* Bottom Highlight Overlay in Visual */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="inline-block text-[11px] font-black uppercase tracking-wider text-indigo-200 mb-1">
                      {course.badge}
                    </div>
                    <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                      <Clock size={13} className="text-emerald-400" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Course Details Body (Right Side) */}
                <div className="lg:w-7/12 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    {/* Mode and Level Pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[11px] font-bold text-brand bg-indigo-50 border border-indigo-100/90 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                        <MapPin size={11} />
                        {course.location}
                      </span>
                      <span className="text-[11px] font-bold text-gray-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                        {course.level}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                        {course.nextBatch}
                      </span>
                    </div>

                    {/* Course Headline */}
                    <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-2.5 leading-snug">
                      {course.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-5">
                      {course.desc}
                    </p>

                    {/* Core Skills Chips */}
                    <div className="mb-5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-2">
                        Key Technologies &amp; Agency Skills Covered:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {course.skills.map((skill, sIdx) => (
                          <span 
                            key={sIdx}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-gray-700 flex items-center gap-1"
                          >
                            <Check size={11} className="text-emerald-600" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pumo-Style Pipe Separated Highlights */}
                    <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 text-[11px] text-gray-600 font-medium leading-relaxed mb-6">
                      <span className="font-extrabold text-brand">Program Deliverables: </span>
                      {course.highlightsPipe}
                    </div>
                  </div>

                  {/* Card Action Buttons (View Details + Enquire) */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-gray-500 font-medium">
                      Includes <span className="font-bold text-gray-900">2-Month Live Agency Internship</span>
                    </div>
                    <div className="flex items-center gap-2.5 w-full sm:w-auto">
                      <a
                        href="#enquire"
                        className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-gray-800 font-extrabold text-xs transition-colors text-center cursor-pointer"
                      >
                        Enquire / Fees
                      </a>
                      {course.detailsUrl && course.detailsUrl.startsWith('/') ? (
                        <Link
                          to={course.detailsUrl}
                          className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-light text-white font-extrabold text-xs transition-all shadow-md text-center flex items-center justify-center gap-1.5 group cursor-pointer"
                        >
                          <span>View Course Details</span>
                          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      ) : (
                        <a
                          href="#enquire"
                          className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-light text-white font-extrabold text-xs transition-all shadow-md text-center flex items-center justify-center gap-1.5 group cursor-pointer"
                        >
                          <span>Apply &amp; Get Syllabus</span>
                          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Recruiter Placement Marquee: "Where Do Our Students Work?" (Pumo Inspired) */}
      <section className="py-14 bg-white border-y border-slate-200/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 text-center">
          <div className="text-xs font-black uppercase tracking-widest text-brand mb-1.5">
            Verified Recruitment Network
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Where Do Our Students Work?
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
            Our alumni are hired by leading digital agencies, growth startups, and corporate tech enterprises across India.
          </p>
        </div>

        {/* Dual Recruiter Track */}
        <div className="space-y-3 select-none">
          <div className="flex gap-4 animate-team-marquee">
            {[...recruiterPartners, ...recruiterPartners].map((rec, rIdx) => (
              <div 
                key={`rec1-${rIdx}`}
                className="px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand font-black text-xs flex items-center justify-center">
                  {rec.name[0]}
                </div>
                <div>
                  <div className="text-xs font-extrabold text-gray-900 whitespace-nowrap">{rec.name}</div>
                  <div className="text-[10px] text-gray-400 font-medium whitespace-nowrap">{rec.domain}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn at Upsera Academy (The 4 Institutional Pillars) */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
            <Sparkles size={14} className="text-brand-light" />
            <span>The Upsera Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight mb-3">
            Why Upsera Academy is Coimbatore's #1 Practical Campus
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm font-medium leading-relaxed">
            Unlike traditional institutes that only teach theoretical concepts, Upsera trains you inside real production workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center mb-4">
              <Laptop size={22} />
            </div>
            <h4 className="text-base font-extrabold text-gray-900 mb-2">
              70% Practical vs 30% Theory
            </h4>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Every class is paired with live exercises, real client ad budgets, and production code deployment.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center mb-4">
              <Briefcase size={22} />
            </div>
            <h4 className="text-base font-extrabold text-gray-900 mb-2">
              2-Month Verified Internship
            </h4>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Work directly inside an active digital agency, generating verified deliverables on live commercial client projects.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center mb-4">
              <Users size={22} />
            </div>
            <h4 className="text-base font-extrabold text-gray-900 mb-2">
              Active Industry Practitioners
            </h4>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Instructors are currently managing commercial ad spends and building modern software, not retired academics.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <Award size={22} />
            </div>
            <h4 className="text-base font-extrabold text-gray-900 mb-2">
              100% Placement Drives
            </h4>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Dedicated recruitment cell providing ATS-optimized resumes, boardroom mock interviews, and direct hiring calls.
            </p>
          </div>
        </div>
      </section>

      {/* Lead Capture Form Section ("Wait! Before You Go..." Pumo Inspired in Upsera Style) */}
      <section className="py-20 scroll-mt-20" id="enquire">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-[36px] p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/10 relative overflow-hidden">
            
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-light/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Column: Heading, Discount Callout & Campus Info */}
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-black tracking-widest uppercase">
                  <Sparkles size={13} className="text-indigo-300" />
                  <span>Free Career Consultation</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Wait! Before you go, <br />
                  <span className="text-emerald-400">Claim Early Enrollment Advantage</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our senior academic counselors in Coimbatore to get your personalized course roadmap, installment options, and scholarship assistance.
                </p>

                {/* Quick Trust Badges */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Free 1-on-1 Profile Evaluation &amp; Career Mapping</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Detailed Syllabus PDF &amp; Tool Stack Breakdown</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Guaranteed 2-Month Agency Internship Enrollment</span>
                  </div>
                </div>

                {/* Campus Address Card */}
                <div className="pt-4 mt-4 border-t border-white/10 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-indigo-300 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white">Coimbatore Campus: </span>
                      237/9, Pollachi Main Rd, SIDCO Post, Rettiyar Colony, Coimbatore, Tamil Nadu 641021
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="lg:col-span-6 bg-white text-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h4 className="text-lg font-extrabold text-gray-900 mb-1">
                  Book Free Counselling &amp; Fee Details
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-5">
                  Fill in your details below and our team will get in touch within 2 business hours.
                </p>

                <form onSubmit={handleLeadSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 9876543210"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. rahul@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Select Interested Course *
                    </label>
                    <select
                      name="course"
                      required
                      defaultValue="Digital Marketing"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    >
                      <option value="Digital Marketing">AI Digital Marketing Course (3 Months)</option>
                      <option value="Full Stack Development">Full Stack Web Development &amp; Cloud (4 Months)</option>
                      <option value="Video Editing">Professional Video Editing &amp; Motion Graphics (3 Months)</option>
                      <option value="App Development">Mobile App Development - Flutter &amp; React Native (4 Months)</option>
                      <option value="Personal Branding">Personal Branding &amp; Authority Strategist (8 Weeks)</option>
                      <option value="Graphic Design">Professional Graphic Design &amp; Visual Identity (3 Months)</option>
                      <option value="UI UX Design">UI/UX Design &amp; Product Figma Systems (3 Months)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Preferred Mode
                    </label>
                    <select
                      name="mode"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    >
                      <option value="Classroom Offline">Classroom / Offline (Coimbatore Campus)</option>
                      <option value="Interactive Online">Interactive Live Online</option>
                      <option value="Weekend Batch">Weekend Professional Batch</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full py-3.5 rounded-xl bg-brand hover:bg-brand-light text-white font-extrabold text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 mt-2"
                  >
                    <span>{formStatus === 'submitting' ? 'Submitting Application...' : 'Submit & Download Course Syllabus'}</span>
                    <ArrowRight size={14} />
                  </button>

                  {formStatus === 'success' && (
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold text-center border border-emerald-200">
                      ✓ Thank you! Our admissions advisor will contact you within 2 hours.
                    </div>
                  )}
                </form>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />

    </div>
  );
}

export default Course;
