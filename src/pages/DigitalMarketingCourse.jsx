import React, { useState, useEffect } from 'react';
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
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Target, 
  Search, 
  Layers, 
  ShieldCheck, 
  Phone, 
  Laptop, 
  FileCheck2,
  Calendar,
  BadgeCheck,
  TrendingUp,
  Download,
  Star,
  BookOpen,
  GraduationCap,
  Building2,
  Compass,
  MessageSquare,
  Zap,
  Check,
  HelpCircle,
  BarChart3,
  Globe,
  Share2,
  MousePointerClick,
  Mail,
  UserCheck,
  Rocket,
  Quote,
  ThumbsUp,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import boy2Img from '../assets/boy2.png';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function DigitalMarketingCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [formStatus, setFormStatus] = useState('idle');
  const [selectedToolCategory, setSelectedToolCategory] = useState('all');
  const [activeToolWorkflow, setActiveToolWorkflow] = useState('paid');
  const [activeChannelTab, setActiveChannelTab] = useState('seo');
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [selectedCareerCategory, setSelectedCareerCategory] = useState('all');
  const [activeCareerRoleId, setActiveCareerRoleId] = useState('dm-exec');
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [activeAudiencePersona, setActiveAudiencePersona] = useState('freshers');
  const [activeWhyUpseraFocus, setActiveWhyUpseraFocus] = useState('training');
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [showAllToolsGrid, setShowAllToolsGrid] = useState(false);

  useEffect(() => {
    document.title = "AI Digital Marketing Course in Coimbatore";
  }, []);

  const toggleModuleAccordion = (idx) => {
    setOpenModuleAccordion(openModuleAccordion === idx ? null : idx);
  };

  const toggleFaqAccordion = (idx) => {
    setOpenFaqAccordion(openFaqAccordion === idx ? null : idx);
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.target);
    formData.append("access_key", "4adc6bd7-434f-4489-97c7-9c87eb094cc3");
    formData.append("course", "Digital Marketing Course in Coimbatore");
    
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

  // 9 Modules from Pages 9-12 of PDF
  const courseModules = [
    {
      title: "Fundamental Digital Marketing",
      topics: [
        "Introduction to Digital Marketing",
        "Types of Digital Marketing Channels",
        "Marketing Funnel (AIDA Model)",
        "Buyer Persona / Target Audience",
        "Market Research & Competitor Analysis",
        "Digital Marketing Strategy & Planning",
        "STP Model",
        "4Ps of Marketing (Digital context)",
        "Branding Basics",
        "Digital Marketing Tools Overview"
      ]
    },
    {
      title: "SEO (Search Engine Optimization)",
      topics: [
        "SEO Basics",
        "Keyword Research",
        "On-Page SEO",
        "Off-Page SEO",
        "Technical SEO",
        "Local SEO",
        "Content & SEO Integration",
        "SEO Tools",
        "SEO Audit & Reporting",
        "Algorithm Updates & Best Practices"
      ]
    },
    {
      title: "AEO Fundamentals",
      topics: [
        "How Answer Engines Work",
        "Content Structuring for AEO",
        "Structured Data & Schema Markup",
        "E-E-A-T Optimization",
        "Voice Search Optimization",
        "Content Formats that Rank in AI Answers",
        "Technical Optimization for AEO",
        "Platform-Specific Optimization",
        "Measuring AEO Performance",
        "AEO vs SEO Integration"
      ]
    },
    {
      title: "Introduction to GEO",
      topics: [
        "How AI Search Engines Work",
        "Content Optimization for AI",
        "Technical GEO",
        "Citation & Brand Mentions",
        "AI Platforms to Optimize",
        "Content Types that Rank in GEO",
        "Measuring GEO Performance",
        "GEO vs SEO Strategy Integration",
        "Future of Search"
      ]
    },
    {
      title: "Web Analytics",
      topics: [
        "Google Analytics (GA4)",
        "Google Search Console",
        "Google Tag Manager (GTM)",
        "Conversion Tracking",
        "Reporting & Dashboards"
      ]
    },
    {
      title: "Social Media Marketing (SMM)",
      topics: [
        "Introduction to SMM",
        "Meta Ads Basics",
        "Account Structure",
        "Budgeting",
        "Audience Targeting",
        "Ad Formats",
        "Placements"
      ]
    },
    {
      title: "Search Engine Marketing (SEM)",
      topics: [
        "SEM Basics",
        "Google Ads Account Setup",
        "Keyword Research for SEM",
        "Campaign Types",
        "Bidding Strategies",
        "Budget & Targeting",
        "Landing Page Optimization",
        "Conversion Tracking",
        "Remarketing",
        "Reporting & Optimization"
      ]
    },
    {
      title: "Pay-Per-Click Advertising (PPC)",
      topics: [
        "Introduction to PPC Advertising",
        "PPC Campaign Structure",
        "Keyword Selection & Match Types",
        "Ad Copy Creation",
        "Bidding Strategies",
        "CPC, CPM & CPA",
        "Audience Targeting",
        "Display Advertising",
        "Remarketing Campaigns",
        "PPC Performance Tracking & Optimization"
      ]
    },
    {
      title: "Email Marketing",
      topics: [
        "Introduction to Email Marketing",
        "Email Marketing Platforms",
        "Email List Building",
        "Lead Generation & Lead Magnets",
        "Email Campaign Creation",
        "Newsletter Design",
        "Email Automation & Workflows",
        "Audience Segmentation",
        "A/B Testing",
        "Email Performance Tracking"
      ]
    }
  ];

  // 5 Core Types of Digital Marketing (Pages 4 & 5)
  const typesOfDM = [
    {
      number: "01",
      title: "Search Engine Optimization (SEO)",
      desc: "SEO is the process of increasing website ranking & online visibility by optimizing its contents as well as performance for search engines. It is comprised of keyword research, on-page optimization, technical SEO, content optimization, and link building.",
      icon: Search,
      tag: "Organic Search"
    },
    {
      number: "02",
      title: "Search Engine Marketing (SEM)",
      desc: "Search Engine Marketing includes promoting a website through placing creative advertisements on search engine sites such as Google. Companies have an opportunity to advertise their websites for particular search queries and reach people interested in buying particular goods or services.",
      icon: Globe,
      tag: "Paid Search"
    },
    {
      number: "03",
      title: "Social Media Marketing (SMM)",
      desc: "Social Media Marketing includes promotion of the brand or company through social media (SM) platforms such as Instagram, LinkedIn, Facebook & YouTube. It encompasses posting of stories, videos, reels, running campaigns as well as interacting with customers on these platforms.",
      icon: Share2,
      tag: "Social Reach"
    },
    {
      number: "04",
      title: "Pay-Per-Click Advertising (PPC)",
      desc: "PPC is the practice of paying whenever a user clicks on the advertised website. In PPC advertising, Google Ad and social media advertising networks provide a platform through which companies can advertise to relevant audiences.",
      icon: MousePointerClick,
      tag: "Performance Ads"
    },
    {
      number: "05",
      title: "Email Marketing",
      desc: "Email marketing is the process through which businesses can communicate with their customers and prospective customers by means of an email marketing campaign. This includes sending newsletters and promotions among others.",
      icon: Mail,
      tag: "Retention & Nurturing"
    }
  ];

  // Common things one can learn across Core Channels (Pages 6 & 7)
  const channelCurriculum = {
    seo: {
      name: "Search Engine Optimization (SEO)",
      badge: "Organic Traffic & Visibility",
      desc: "Seo course coimbatore teaches you about increasing the visibility of your website & reaching out to your target customers through search engines.",
      items: [
        "SEO Basics & Crawler Mechanics",
        "Keyword Research Mastery",
        "On-Page SEO Optimization",
        "Off-Page SEO & Link Building",
        "Technical SEO & Core Web Vitals",
        "Local SEO (Google My Business / GMB)",
        "SEO Analysis & Tools (SEMrush, GSC, Screaming Frog)"
      ]
    },
    smm: {
      name: "Social Media Marketing (SMM)",
      badge: "Brand Reach & Viral Content",
      desc: "Learn to build high-converting organic presence, run scalable Meta Ads across Instagram and Facebook, and foster engaged brand communities.",
      items: [
        "Social Media Architecture & Algorithm Secrets",
        "Meta Ads Manager Account Structure",
        "Targeting (Core, Custom & Lookalike Audiences)",
        "Campaign Budget Optimization (CBO) & Scaling",
        "High-Converting Visuals, Hooks & Reels Creation",
        "Multi-Platform Placements (Stories, Feed, Reels)",
        "Community Management, Brand Tone & SMM Reporting"
      ]
    },
    sem: {
      name: "Search Engine Marketing (SEM)",
      badge: "High-Intent Commercial Ads",
      desc: "Capture high-intent purchase queries directly on Google with precision Search, Shopping, and Performance Max ad campaigns.",
      items: [
        "SEM Foundations & Google Ads Account Setup",
        "Commercial Keyword Intent & Match Types",
        "Google Ads Campaign Types (Search, PMax, Display)",
        "Bidding Strategies (tCPA, tROAS, Max Conversions)",
        "Budget Allocation, Geo-Targeting & Ad Extensions",
        "High-Converting Landing Page Optimization",
        "Conversion Attribution Tracking & Negative Keywords"
      ]
    },
    ppc: {
      name: "Pay-Per-Click Advertising (PPC)",
      badge: "Paid Media Economics & ROI",
      desc: "Master the financial metrics of paid traffic, audience funnels, ad copy testing, and maximum conversion rates.",
      items: [
        "PPC Advertising Principles & Campaign Hierarchy",
        "Keyword Selection, Clustering & Match Types",
        "Persuasive Ad Copywriting & CTA Engineering",
        "Bidding Strategies & Budget Control",
        "Financial Unit Economics: CPC, CPM, CPA & ROAS",
        "Audience Retargeting & Display Network Placements",
        "PPC Performance Auditing & Continuous Optimization"
      ]
    },
    email: {
      name: "Email Marketing",
      badge: "Predictable Retention & Nurturing",
      desc: "Build highly responsive subscriber lists, automate customer nurturing sequences, and generate consistent high-margin revenue.",
      items: [
        "Email Marketing Architecture & Platform Setup",
        "High-Converting Lead Magnets & List Building",
        "Strategic Email Campaign Creation",
        "Responsive Newsletter Design & Copywriting",
        "Automated Drip Workflows & Welcome Sequences",
        "Audience Segmentation & Behavioral Triggers",
        "A/B Testing Subject Lines & Deliverability Optimization"
      ]
    }
  };

  // Popular Career Roles (Page 5) - Enhanced with categories, tools, badges & unique insights
  const popularCareerRoles = [
    {
      id: "dm-exec",
      categories: ["all", "general", "seo", "social", "paid"],
      title: "Digital Marketing Executive",
      level: "Core Industry Foundation",
      salary: "₹3.5L - ₹5.5L / yr",
      icon: Rocket,
      desc: "Execute multi-channel brand campaigns, coordinate visual creatives, manage daily social & ad posting, and report campaign KPIs.",
      tools: ["Meta Business Suite", "Google Ads", "Canva Pro", "WordPress", "Campaign QA"],
      hiringFact: "180+ Active agency & corporate vacancies across Coimbatore, Chennai & remote hubs.",
      highlight: "High Hiring Volume"
    },
    {
      id: "seo-spec",
      categories: ["all", "seo"],
      title: "SEO Specialist",
      level: "Technical & Organic Track",
      salary: "₹4.0L - ₹7.0L / yr",
      icon: Search,
      desc: "Drive compounding organic search rankings, conduct keyword intelligence audits, optimize on-page signals, and fix technical crawl errors.",
      tools: ["SEMrush", "Google Search Console", "Screaming Frog", "Ahrefs", "Schema Markup"],
      hiringFact: "High corporate demand for local SEO, Google Map-Pack, and core web vitals specialists.",
      highlight: "Compounding Growth"
    },
    {
      id: "smm",
      categories: ["all", "social"],
      title: "Social Media Manager",
      level: "Creative & Brand Strategy",
      salary: "₹3.8L - ₹6.5L / yr",
      icon: Share2,
      desc: "Command organic social presence, direct viral short-form video hooks, foster engaged brand communities, and scale influencer tie-ups.",
      tools: ["CapCut / Premiere", "Meta Creator Studio", "Viral Hook Frameworks", "Canva", "Social Listening"],
      hiringFact: "Top retail, fashion, and lifestyle brands actively recruiting reels & community creators.",
      highlight: "Brand Engagement"
    },
    {
      id: "google-ads",
      categories: ["all", "paid"],
      title: "Google Ads Specialist",
      level: "Performance & Search Intent",
      salary: "₹4.5L - ₹8.0L / yr",
      icon: Target,
      desc: "Architect high-converting Google Search, Performance Max, Display Network, and YouTube video ad funnels that maximize lead quality and ROAS.",
      tools: ["Google Ads Editor", "PMax Campaigns", "Keyword Planner", "Negative Match Types", "GTM Conversion Tagging"],
      hiringFact: "Performance agencies offer lucrative quarterly performance bonuses tied directly to ROAS.",
      highlight: "High ROAS Focus"
    },
    {
      id: "content-spec",
      categories: ["all", "social", "seo"],
      title: "Content Marketing Specialist",
      level: "Authority & Inbound Track",
      salary: "₹3.6L - ₹6.0L / yr",
      icon: FileCheck2,
      desc: "Write persuasive landing page copy, authoritative pillar blog posts, lead magnet playbooks, and educational email sequences that generate inbound leads.",
      tools: ["Copywriting Frameworks (AIDA/PAS)", "Grammarly Business", "Notion", "Lead Magnets", "Content Calendars"],
      hiringFact: "Huge demand across B2B SaaS, IT product firms, and healthcare service brands.",
      highlight: "Inbound Authority"
    },
    {
      id: "ppc-analyst",
      categories: ["all", "paid", "analytics"],
      title: "PPC Analyst",
      level: "Paid Media Specialist",
      salary: "₹4.2L - ₹7.5L / yr",
      icon: MousePointerClick,
      desc: "Manage high-volume ad budgets, analyze cross-channel unit economics, run rigorous A/B creative experiments, and scale client ROAS profitability.",
      tools: ["Meta Ads Manager", "Looker Studio", "Smart Bidding Models", "UTM Tracking Architecture", "A/B Testing"],
      hiringFact: "High hiring priority for candidates with verifiable proof of live ad budget management.",
      highlight: "Budget Scaling"
    },
    {
      id: "email-spec",
      categories: ["all", "analytics"],
      title: "Email Marketing Specialist",
      level: "Retention & CRM Track",
      salary: "₹3.5L - ₹6.2L / yr",
      icon: Mail,
      desc: "Build automated customer nurturing journeys, segment subscriber lists by purchase behavior, and maximize repeat customer lifetime value (LTV).",
      tools: ["Mailchimp", "Klaviyo", "Drip Workflows", "List Hygiene & Segmentation", "Deliverability Auditing"],
      hiringFact: "Mission-critical retention role across direct-to-consumer (DTC) brands and subscription businesses.",
      highlight: "Retention & LTV"
    },
    {
      id: "dm-analyst",
      categories: ["all", "analytics"],
      title: "Digital Marketing Analyst",
      level: "Data & Attribution Specialist",
      salary: "₹4.8L - ₹8.5L / yr",
      icon: TrendingUp,
      desc: "Build comprehensive full-funnel attribution models in GA4, engineer real-time Looker Studio dashboards, and turn raw traffic data into business growth.",
      tools: ["Google Analytics 4 (GA4)", "Google Tag Manager (GTM)", "Looker Studio", "Attribution Models", "Cohort Analysis"],
      hiringFact: "Premium salary tier with notable talent shortage for certified GA4 measurement specialists.",
      highlight: "Premium Analytics"
    },
    {
      id: "freelance-dm",
      categories: ["all", "freelance"],
      title: "Freelance Digital Marketer",
      level: "Independent Growth Consultant",
      salary: "₹35K - ₹1.5L / mo",
      icon: Laptop,
      desc: "Operate as an independent growth partner, pitch high-ticket monthly retainers, deliver measurable marketing results, and build recurring client income.",
      tools: ["Client Pitch Decks", "Retainer Contracts", "Monthly ROI Reports", "LinkedIn Inbound", "Invoicing Systems"],
      hiringFact: "Unlimited income upside; deliver high-ticket retainers to international clients in US, UK & UAE.",
      highlight: "High Income Freedom"
    }
  ];

  const careerFilterCategories = [
    { id: 'all', label: 'All Roles (9)' },
    { id: 'paid', label: 'Paid Ads & PPC' },
    { id: 'seo', label: 'SEO & Organic Growth' },
    { id: 'social', label: 'Social & Content' },
    { id: 'analytics', label: 'Analytics & Retention' },
    { id: 'freelance', label: 'Freelance & Consulting' }
  ];

  const filteredCareerRoles = selectedCareerCategory === 'all'
    ? popularCareerRoles
    : popularCareerRoles.filter(role => role.categories.includes(selectedCareerCategory));

  const activeCareerRole = popularCareerRoles.find(role => role.id === activeCareerRoleId) 
    || filteredCareerRoles[0] 
    || popularCareerRoles[0];

  const handleCareerCategorySelect = (catId) => {
    setSelectedCareerCategory(catId);
    const newFiltered = catId === 'all' 
      ? popularCareerRoles 
      : popularCareerRoles.filter(role => role.categories.includes(catId));
    if (newFiltered.length > 0 && !newFiltered.some(r => r.id === activeCareerRoleId)) {
      setActiveCareerRoleId(newFiltered[0].id);
    }
  };

  // Course Outcomes (Pages 5-6)
  const courseOutcomes = [
    "Acquire understanding of concepts and channels of digital marketing which are employed to promote business growth.",
    "Build expertise in SEO, AEO, GEO, social media marketing, Google Ads, PPC & email marketing.",
    "Get to know AI-based tools which can be used for content creation, planning campaigns & conducting marketing activities.",
    "Learn to plan, monitor & optimize digital marketing campaigns.",
    "Acquire practical experience through practical assignments, projects and also internship training.",
    "Equip yourself with the skills & confidence to look for job opportunities, freelance work and also entrepreneurship opportunities."
  ];

  // 4 Student Placement Success Stories (Page 3)
  const studentSuccessStories = [
    {
      name: "Franklin (Arun Albert)",
      role: "Digital Marketing Executive",
      company: "Placed at Infinix / Partner Agency",
      package: "4.8 LPA",
      image: "/achievers/franklin.jpg",
      highlight: "Rising Into Digital Growth",
      quote: "Overcame initial doubts through focused effort and guided practical learning, leading to a core role in digital marketing with real ad spend experience."
    },
    {
      name: "Bhuvana (Yamini)",
      role: "SEO Specialist",
      company: "Placed at Crystal Zen Technologies",
      package: "4.5 LPA",
      image: "/achievers/bhuvana.jpg",
      highlight: "Building Digital Confidence",
      quote: "Transformed interest into deep technical SEO expertise through live website audits, keyword clustering, and practical search engine optimization."
    },
    {
      name: "Pandi (Renuka Devi)",
      role: "Performance Marketer",
      company: "Placed at Asquarepop Marketing",
      package: "5.2 LPA",
      image: "/achievers/pandi.jpg",
      highlight: "Breaking Into Digital Marketing",
      quote: "Moved from a non-tech background into digital performance marketing by building hands-on Meta and Google Ads skills and staying consistent."
    },
    {
      name: "Minnikodi (Uma Rajeswari)",
      role: "Social Media Strategist",
      company: "Placed at Chamaka Infotech",
      package: "4.2 LPA",
      image: "/achievers/minnikodi.jpg",
      highlight: "Restart to Digital Success",
      quote: "Turned a career restart into a Digital Marketing role through consistent learning, strategy application, and effective mentorship guidance."
    }
  ];

  // 5 Authentic Student Reviews (Pages 13 & 14)
  const studentReviews = [
    {
      name: "Pradeep",
      location: "Coimbatore",
      tag: "SEO & Google Ads",
      keyTakeaway: "Learned SEO, social media marketing, Google Ads & content marketing with practical hands-on tasks.",
      review: "My experience at Upsera Academy was really good. I learned SEO, social media marketing, Google Ads, and content marketing from the basics. The trainer explained every topic clearly and gave us practical tasks to understand how digital marketing works. I gained useful knowledge and confidence through this course."
    },
    {
      name: "Vikram",
      location: "Coimbatore",
      tag: "Technical SEO & Audits",
      keyTakeaway: "Hands-on experience in keyword research, on-page, off-page & technical SEO using live tools.",
      review: "I was searching for good SEO courses in Coimbatore and joined Upsera Academy. The training helped me understand keyword research, on-page SEO, off-page SEO, and technical SEO. I also got practical experience using SEO tools and analysing websites. The trainer was friendly and cleared all my doubts during the sessions."
    },
    {
      name: "Vaishal",
      location: "Tirupur",
      tag: "Tools & Strategy Building",
      keyTakeaway: "Enjoyed practical sessions, working with digital marketing tools & building real marketing strategies.",
      review: "Joining Upsera Academy was a good decision for me. I enjoyed the practical sessions because they helped me understand the topics better. We learned how to work with digital marketing tools, create strategies, and complete different tasks. The learning environment was comfortable, and the trainer was always ready to help."
    },
    {
      name: "Santhosh",
      location: "Pollachi",
      tag: "Career Switcher Skills",
      keyTakeaway: "Classes were beginner-friendly, trainer explained every concept with examples & continuous support.",
      review: "I joined the digital marketing course to learn new skills and improve my career opportunities. The classes were easy to understand, even for a beginner like me. The trainer explained each concept with examples and helped me whenever I had questions. I am happy with the guidance and support I received at Upsera Academy."
    },
    {
      name: "Dharshini",
      location: "Thanjavur",
      tag: "Full-Funnel Agency Practice",
      keyTakeaway: "Covered SEO, social media, Google Ads & content creation, applying skills to real commercial projects.",
      review: "I had a great learning experience at Upsera Academy. The course covered different areas of digital marketing, including SEO, social media marketing, Google Ads, and content creation. The practical training helped me understand how these skills are used in real projects. I would recommend Upsera Academy to anyone who wants to learn digital marketing."
    }
  ];

  // 4 Key Agency Transformations (Before vs After Institutional Reality)
  const whyUpseraTransformations = [
    {
      id: "training",
      label: "70% Practical vs Theory",
      icon: Target,
      badge: "Methodology Transformation",
      traditional: {
        title: "80% Classroom Lectures from Outdated PPT Slides",
        sub: "The Old Classroom Way",
        points: [
          "Students sit passively taking notes on 2018-era marketing definitions",
          "Zero actual ad budget: you only look at static screenshots of ad managers",
          "Dummy homework assignments that no hiring agency takes seriously"
        ],
        verdict: "Graduates freeze during live agency interviews when asked to run an ad."
      },
      upsera: {
        title: "70% Hands-On Live Agency Campaigns With Real Budgets",
        sub: "The Upsera Live Standard",
        points: [
          "Manage real Google Ads & Meta ad spends with ₹50,000+ live commercial budgets",
          "Execute live technical SEO audits, site crawl health fixes, and keyword clustering",
          "Build live client conversion funnels with real GA4 event attribution tracking"
        ],
        metric: "₹50,000+ Live Ad Budgets Handled",
        verdict: "Walk into interviews with proven, live dashboard campaign case studies."
      }
    },
    {
      id: "mentors",
      label: "Agency Heads vs Lecturers",
      icon: Users,
      badge: "Faculty Transformation",
      traditional: {
        title: "Academic Faculties With Zero Active Client Work",
        sub: "Theoretical Teachers",
        points: [
          "Full-time lecturers who haven't managed a live commercial ad spend in years",
          "Teaching outdated SEO tricks that Google penalized three algorithm updates ago",
          "Unable to guide you on real client reporting, negotiation, or troubleshooting"
        ],
        verdict: "Academic advice detached from today's fast-moving marketing reality."
      },
      upsera: {
        title: "Seasoned Agency Directors & Active Marketing Practitioners",
        sub: "Full-Time Practitioners",
        points: [
          "Mentors currently running commercial ad accounts spending ₹10L+ every month",
          "Learn modern 2026 AI workflows: AEO (Answer Engine), GEO search, and ChatGPT-4o",
          "1-on-1 weekly campaign audits, direct feedback, and agency workflow etiquette"
        ],
        metric: "Active Agency Campaign Directors",
        verdict: "Learn the exact daily tactics that top performance agencies use today."
      }
    },
    {
      id: "internship",
      label: "Commercial Internship vs Dummy Project",
      icon: Briefcase,
      badge: "Experience Transformation",
      traditional: {
        title: "Fictional Demo Mockups & Paper Certificates",
        sub: "Fake Project Work",
        points: [
          "Building a demo WordPress site on localhost that no customer ever visits",
          "Printing a certificate with zero external verification or employer credibility",
          "Zero client communication, zero ad spend risk, and zero business accountability"
        ],
        verdict: "Employers instantly detect lack of genuine agency exposure."
      },
      upsera: {
        title: "2-Month Commercial Agency Internship On Active Accounts",
        sub: "Verified Agency Proof",
        points: [
          "Work directly on commercial client deliverables for partner brands & businesses",
          "Experience real client briefs, KPIs, daily standups, and performance reporting",
          "Receive a verified Agency Work Certificate with measurable business contributions"
        ],
        metric: "2 Months Genuine Agency Internship",
        verdict: "Graduate with 2 months of verified agency experience on your resume."
      }
    },
    {
      id: "placement",
      label: "120+ Placement Drives vs Job Links",
      icon: Award,
      badge: "Career Transformation",
      traditional: {
        title: "Forwarded WhatsApp Links & 'Good Luck' Messages",
        sub: "Passive Job Sharing",
        points: [
          "Sharing generic public job links copied from Naukri or LinkedIn groups",
          "Zero personalized resume tailoring, zero mock interviews, zero HR contacts",
          "Students left on their own competing against 500+ applicants for every role"
        ],
        verdict: "Months wasted waiting for callbacks without interview grooming."
      },
      upsera: {
        title: "Dedicated ATS Resume Engineering & 120+ Direct Recruiter Drives",
        sub: "Dedicated Placement Cell",
        points: [
          "Custom ATS resume engineering positioning your live portfolio proofs first",
          "Rigorous technical mock interviews with personalized feedback from hiring heads",
          "Exclusive recruitment drives and interview calls across 120+ partner agencies"
        ],
        metric: "120+ Agency Hiring Network",
        verdict: "Direct pipeline connecting your verified portfolio to hiring managers."
      }
    }
  ];

  // Brand Logo Vector Component Helper
  const renderBrandLogo = (id, size = "w-8 h-8") => {
    switch (id) {
      case 'ga4':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="14" width="4.5" height="8" rx="2" fill="#F9AB00" />
            <rect x="9.5" y="8" width="4.5" height="14" rx="2" fill="#E37400" />
            <rect x="17" y="2" width="4.5" height="20" rx="2" fill="#EA4335" />
          </svg>
        );
      case 'google-ads':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <path d="M4.5 14.5L10.5 4.1C11.3 2.7 13.1 2.2 14.5 3L16 3.9C17.4 4.7 17.9 6.5 17.1 7.9L11.1 18.3C10.3 19.7 8.5 20.2 7.1 19.4L5.6 18.5C4.2 17.7 3.7 15.9 4.5 14.5Z" fill="#FBBC04"/>
            <path d="M19.5 14.5L13.5 4.1C12.7 2.7 10.9 2.2 9.5 3L8 3.9C6.6 4.7 6.1 6.5 6.9 7.9L12.9 18.3C13.7 19.7 15.5 20.2 16.9 19.4L18.4 18.5C19.8 17.7 20.3 15.9 19.5 14.5Z" fill="#4285F4"/>
            <circle cx="5" cy="18" r="3" fill="#34A853"/>
          </svg>
        );
      case 'meta-ads':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <path d="M12 13.5C10.5 11 8.5 8.5 5.5 8.5C2.5 8.5 1 10.8 1 13.5C1 16.5 2.8 19 5.5 19C8 19 10 16.8 12 14C14 16.8 16 19 18.5 19C21.2 19 23 16.5 23 13.5C23 10.8 21.5 8.5 18.5 8.5C15.5 8.5 13.5 11 12 13.5ZM5.5 16.5C3.8 16.5 3 15 3 13.5C3 12 3.8 10.5 5.5 10.5C7.3 10.5 9 12.5 10.3 14.3C9 15.7 7.5 16.5 5.5 16.5ZM18.5 16.5C16.5 16.5 15 15.7 13.7 14.3C15 12.5 16.7 10.5 18.5 10.5C20.2 10.5 21 12 21 13.5C21 15 20.2 16.5 18.5 16.5Z" fill="url(#metaGradTools)"/>
            <defs>
              <linearGradient id="metaGradTools" x1="1" y1="13.5" x2="23" y2="13.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0064E0"/>
                <stop offset="0.5" stopColor="#0081FB"/>
                <stop offset="1" stopColor="#0064E0"/>
              </linearGradient>
            </defs>
          </svg>
        );
      case 'gsc':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="3" width="20" height="18" rx="4" fill="#4285F4"/>
            <path d="M6 16L10 11L14 14L18 8" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="18" cy="8" r="2" fill="#34A853"/>
            <path d="M14 17L18 17" stroke="#FBBC04" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'gtm':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#246FDB"/>
            <path d="M8 8H16V10.5H13.5V16H10.5V10.5H8V8Z" fill="white"/>
            <circle cx="15.5" cy="14.5" r="1.5" fill="#8AB4F8"/>
          </svg>
        );
      case 'semrush':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#FF642D"/>
            <path d="M12 5C10 8 7 11 7 14C7 16.8 9.2 19 12 19C14.8 19 17 16.8 17 14C17 11 14 8 12 5ZM12 17C10.9 17 10 16.1 10 15C10 13.5 11.2 12.2 12 11C12.8 12.2 14 13.5 14 15C14 16.1 13.1 17 12 17Z" fill="white"/>
          </svg>
        );
      case 'canva':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <circle cx="12" cy="12" r="10" fill="url(#canvaGradTools)"/>
            <path d="M15.5 9.5C14.8 8.6 13.6 8.2 12.2 8.2C9.5 8.2 7.8 10.3 7.8 13C7.8 15.3 9.3 16.8 12 16.8C13.8 16.8 15 16 15.8 14.8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <defs>
              <linearGradient id="canvaGradTools" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00C4CC"/>
                <stop offset="1" stopColor="#7D2AE8"/>
              </linearGradient>
            </defs>
          </svg>
        );
      case 'wordpress':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <circle cx="12" cy="12" r="10" fill="#21759B"/>
            <path d="M12 4C7.6 4 4 7.6 4 12C4 13.9 4.7 15.7 5.8 17.1L9.2 7.7H11.2L8.2 16.2L10.8 18.8C11.2 18.9 11.6 19 12 19C12.8 19 13.6 18.8 14.3 18.4L11.7 11.2L13.7 11.2L15.6 16.8C17.7 15.7 19.2 13.5 19.8 11C20 10.7 20 10.3 20 10C19.7 7.2 17.5 5 14.8 5C13.8 5 12.9 5.3 12 5.8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'shopify':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <path d="M18.5 5.5L16.5 4.5L15 4C14.8 3.5 14.5 3 14 2.8C13.5 2.5 12.8 2.5 12.2 2.8C11.8 3 11.5 3.5 11.2 4L8.5 4.8L5.5 19.5L16.5 21.5L20.5 18L18.5 5.5Z" fill="#95BF47"/>
            <path d="M13.8 8C13.8 7.5 13.4 7.2 12.8 7.2C12.1 7.2 11.6 7.6 11.6 8.2C11.6 9.4 14.5 9.8 14.5 11.6C14.5 13 13.3 13.8 12 13.8C10.5 13.8 9.6 12.8 9.6 12.8L10.2 11.5C10.2 11.5 11 12.4 12 12.4C12.6 12.4 13 12.1 13 11.6C13 10.4 10.2 10.1 10.2 8.2C10.2 6.8 11.3 5.8 12.8 5.8C13.8 5.8 14.6 6.3 14.6 6.3L13.8 8Z" fill="white"/>
          </svg>
        );
      case 'screaming-frog':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#3B821A"/>
            <circle cx="8" cy="9" r="3" fill="white"/>
            <circle cx="16" cy="9" r="3" fill="white"/>
            <circle cx="8" cy="9" r="1.5" fill="#1A3B0A"/>
            <circle cx="16" cy="9" r="1.5" fill="#1A3B0A"/>
            <path d="M6 15C8 17.5 16 17.5 18 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'dv360':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#00897B"/>
            <polygon points="12,5 19,12 12,19 5,12" fill="white"/>
            <polygon points="12,8 16,12 12,16 8,12" fill="#004D40"/>
          </svg>
        );
      case 'chatgpt':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#10A37F"/>
            <path d="M12 6.5C10.5 6.5 9.2 7.2 8.5 8.3L8.5 10.2L9.8 9.5C10.4 9.1 11.2 9 12 9C13.7 9 15 10.3 15 12V12.5L16.2 13.2C16.7 12.9 17 12.4 17 11.8C17 10.5 16 9.5 14.8 9.5H13.5V8C13.5 7.2 12.8 6.5 12 6.5Z" fill="white"/>
            <circle cx="12" cy="12" r="2.5" fill="white"/>
          </svg>
        );
      case 'gemini':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <path d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z" fill="url(#geminiGradTools)"/>
            <defs>
              <linearGradient id="geminiGradTools" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1BA1E3"/>
                <stop offset="0.5" stopColor="#5B68DF"/>
                <stop offset="1" stopColor="#C451D0"/>
              </linearGradient>
            </defs>
          </svg>
        );
      case 'claude':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#D97706"/>
            <path d="M12 4L13.5 9L18.5 7.5L15 12L19.5 15L14 15.5L15.5 20L12 16.5L8.5 20L10 15.5L4.5 15L9 12L5.5 7.5L10.5 9L12 4Z" fill="white"/>
          </svg>
        );
      case 'grok':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#111827"/>
            <path d="M6 6L14 16M11 11.5L18 6M6 18L10.5 13M18 18L13.5 12.5" stroke="white" strokeWidth="2.4" strokeLinecap="round"/>
          </svg>
        );
      case 'nanobanana':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#F59E0B"/>
            <path d="M7 16C9 17.5 14 17 17 11C18 9 17.5 7 17.5 7C17.5 7 15.5 8 13.5 10C10.5 13 8 14.5 7 16Z" fill="white"/>
            <circle cx="9" cy="8" r="1.5" fill="white"/>
          </svg>
        );
      case 'notebooklm':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#4F46E5"/>
            <rect x="6" y="6" width="12" height="12" rx="2" stroke="white" strokeWidth="1.8"/>
            <line x1="9" y1="10" x2="15" y2="10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="15" cy="6" r="2" fill="#FBBF24"/>
          </svg>
        );
      case 'gtrends':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#1E88E5"/>
            <path d="M5 16L10 11L14 14L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <polygon points="19,7 15,7 19,11" fill="white"/>
          </svg>
        );
      case 'gtmetrix':
        return (
          <svg viewBox="0 0 24 24" className={size} fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#0288D1"/>
            <path d="M5 15C5 11.1 8.1 8 12 8C15.9 8 19 11.1 19 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="12" y1="15" x2="16" y2="11" stroke="#FF5722" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="12" cy="15" r="2" fill="white"/>
          </svg>
        );
      default:
        return (
          <div className={`${size} rounded-lg bg-indigo-50 flex items-center justify-center text-brand font-black text-xs`}>
            DM
          </div>
        );
    }
  };

  // Tools & Technologies (Pages 12-13)
  const allTools = [
    { id: "ga4", name: "Google Analytics 4 (GA4)", category: "marketing", tag: "Web Analytics & Custom Events" },
    { id: "google-ads", name: "Google Ads", category: "marketing", tag: "Search, PMax & Display Ads" },
    { id: "meta-ads", name: "Meta Ads Manager", category: "marketing", tag: "Facebook & Instagram Advertising" },
    { id: "gsc", name: "Google Search Console", category: "marketing", tag: "Organic Indexing & Technical SEO" },
    { id: "gtm", name: "Google Tag Manager (GTM)", category: "marketing", tag: "Event Triggers & Tag Deployment" },
    { id: "semrush", name: "SEMrush", category: "marketing", tag: "Keyword & Competitor Intelligence" },
    { id: "canva", name: "Canva Pro", category: "marketing", tag: "Ad Creatives & Visual Assets" },
    { id: "wordpress", name: "WordPress & Elementor", category: "marketing", tag: "Landing Pages & CMS Optimization" },
    { id: "shopify", name: "Shopify", category: "marketing", tag: "E-Commerce Store & Tracking" },
    { id: "screaming-frog", name: "Screaming Frog", category: "marketing", tag: "Technical Site Crawling & Audits" },
    { id: "dv360", name: "Display & Video 360", category: "marketing", tag: "Programmatic Display Network" },
    { id: "chatgpt", name: "ChatGPT / OpenAI", category: "ai", tag: "Copywriting & Persona Formulation" },
    { id: "gemini", name: "Google Gemini", category: "ai", tag: "Strategic Research & Planning" },
    { id: "claude", name: "Anthropic Claude", category: "ai", tag: "Long-form Content & Ad Angles" },
    { id: "grok", name: "xAI Grok", category: "ai", tag: "Real-time Trends & Audience Sentiment" },
    { id: "nanobanana", name: "Nano Banana", category: "ai", tag: "Creative Prompting & Automation" },
    { id: "notebooklm", name: "Google NotebookLM", category: "ai", tag: "Deep Research Synthesis" },
    { id: "gtrends", name: "Google Trends", category: "ai", tag: "Seasonal Keyword Demand" },
    { id: "gtmetrix", name: "GTmetrix", category: "ai", tag: "Page Speed & Core Web Vitals" }
  ];

  const track1Tools = allTools.filter(t => t.category === 'marketing');
  const track2Tools = allTools.filter(t => t.category === 'ai');

  // 4 Practical Agency Workflows (Replacing repetitive box cards)
  const toolWorkflows = [
    {
      id: "paid",
      title: "Paid Media & Performance Ads",
      badge: "High ROAS Acquisition",
      tagline: "Deploy profitable ad budgets across Search, Meta & Display networks",
      tools: [
        { id: "google-ads", name: "Google Ads", role: "Search, PMax & YouTube" },
        { id: "meta-ads", name: "Meta Ads Manager", role: "Facebook & Instagram Ads" },
        { id: "dv360", name: "Display & Video 360", role: "Programmatic Ads" },
        { id: "gtm", name: "Google Tag Manager", role: "Event Triggers & Tagging" }
      ],
      practicalDeliverables: [
        "Architect live Performance Max & Search ad campaigns with target CPA bidding.",
        "Design multi-layered Meta ad funnels (Cold Prospecting -> Warm Nurturing -> Retargeting).",
        "Set up server-side conversion tracking & custom event triggers without coding."
      ],
      stats: { metric: "3.8x - 5.2x", label: "Average Campaign ROAS Achieved in Lab" }
    },
    {
      id: "seo",
      title: "Technical SEO & Organic Discovery",
      badge: "Compounding Free Traffic",
      tagline: "Dominate Google Page 1 with technical crawling & keyword intelligence",
      tools: [
        { id: "gsc", name: "Google Search Console", role: "Indexation & Performance" },
        { id: "semrush", name: "SEMrush", role: "Competitor & Keyword Recon" },
        { id: "screaming-frog", name: "Screaming Frog", role: "Deep Technical Site Crawl" },
        { id: "gtmetrix", name: "GTmetrix", role: "Core Web Vitals & Speed" },
        { id: "gtrends", name: "Google Trends", role: "Seasonal Keyword Peaks" }
      ],
      practicalDeliverables: [
        "Audit 500+ URLs for broken canonicals, 404 redirects & Core Web Vitals.",
        "Uncover high-intent commercial keywords competitors are ranking for.",
        "Optimize schema markup, internal link graphs, and Google Business Map-Pack."
      ],
      stats: { metric: "Top 3", label: "Rankings Targeted for Commercial Keywords" }
    },
    {
      id: "ai",
      title: "Generative AI & Creative Suites",
      badge: "10x Productivity Advantage",
      tagline: "Automate copywriting, market research, and multi-asset creatives in seconds",
      tools: [
        { id: "chatgpt", name: "ChatGPT / OpenAI", role: "Ad Copywriting & Buyer Personas" },
        { id: "gemini", name: "Google Gemini", role: "Strategic Research & Search Intent" },
        { id: "claude", name: "Anthropic Claude", role: "High-Authority Long-Form Content" },
        { id: "grok", name: "xAI Grok", role: "Real-Time Sentiment & Trends" },
        { id: "nanobanana", name: "Nano Banana", role: "Visual Prompting & Automation" },
        { id: "canva", name: "Canva Pro", role: "Ad Creatives & Brand Guidelines" }
      ],
      practicalDeliverables: [
        "Generate 20+ viral ad hook variants using proven direct-response frameworks (AIDA/PAS).",
        "Conduct competitive market research and buyer persona synthesis in under 10 minutes.",
        "Design scroll-stopping social ad creatives, banners, and carousel decks."
      ],
      stats: { metric: "60% Faster", label: "Campaign Execution Time with AI Prompting" }
    },
    {
      id: "analytics",
      title: "Analytics, Attribution & E-Commerce",
      badge: "Revenue & Measurement",
      tagline: "Turn raw traffic data into scalable business decisions",
      tools: [
        { id: "ga4", name: "Google Analytics 4", role: "Full-Funnel Attribution" },
        { id: "shopify", name: "Shopify", role: "DTC Store Setup & Tracking" },
        { id: "wordpress", name: "WordPress & Elementor", role: "High-Converting Landers" },
        { id: "notebooklm", name: "Google NotebookLM", role: "Data & Document Synthesis" }
      ],
      practicalDeliverables: [
        "Build executive Looker Studio dashboards tracking CAC, ROAS, and LTV in real-time.",
        "Configure custom GA4 event funnels for checkout drops and cart abandonment.",
        "Launch high-converting landing pages with seamless tracking pixel integration."
      ],
      stats: { metric: "100%", label: "Real-Time Conversion Tracking Accuracy" }
    }
  ];

  const currentWorkflow = toolWorkflows.find(w => w.id === activeToolWorkflow) || toolWorkflows[0];

  const filteredTools = selectedToolCategory === 'all' 
    ? allTools 
    : allTools.filter(t => t.category === selectedToolCategory);

  // 6 Highlights (Pages 15-16)
  const courseHighlights = [
    {
      num: "01",
      title: "Learn Through Live Assignments",
      desc: "Do practical assignments and live projects in order to learn about SEO, social media marketing campaigns, Google ads, and other digital marketing activities.",
      icon: Laptop
    },
    {
      num: "02",
      title: "Do Digital Marketing Training",
      desc: "Learn about SEO, AEO, GEO, PPC, email marketing, content marketing, social media marketing, web analytics, and other important marketing skills.",
      icon: BookOpen
    },
    {
      num: "03",
      title: "AI Enabled Marketing Skills",
      desc: "Learn about the latest AI technologies that can be used for content generation, marketing improvement, data analysis, and other daily marketing tasks.",
      icon: Zap
    },
    {
      num: "04",
      title: "Guidance of Experts",
      desc: "Get expert guidance from trainers, participate in interactive classes, clear your doubts while building your digital marketing skills.",
      icon: Users
    },
    {
      num: "05",
      title: "Internship + Industry Experience",
      desc: "Finish one month of structured training followed by two months of internship in order to put your learning into practice.",
      icon: Briefcase
    },
    {
      num: "06",
      title: "Career & Portfolio Building",
      desc: "Develop practical projects, build your professional portfolio, improve interviewing skills & get placement help for your future career prospects.",
      icon: Rocket
    }
  ];

  // Placement Support 6 Steps (Pages 16-17) - Enhanced with Icons & Milestones
  const placementSteps = [
    {
      step: "01",
      badge: "Direction & Strategy",
      title: "Career Guidance Sessions",
      desc: "One-on-one sessions with senior practitioners to evaluate your background and map your high-growth specialization (SEO, Performance Ads, or Analytics).",
      milestone: "1-on-1 Niche Mapping",
      icon: Compass
    },
    {
      step: "02",
      badge: "ATS Optimization",
      title: "Resume Building",
      desc: "ATS-engineered corporate resumes highlighting verified live project metrics, tools mastered, and commercial client portfolio case studies.",
      milestone: "95%+ ATS Recruiter Pass Rate",
      icon: FileCheck2
    },
    {
      step: "03",
      badge: "Technical Mastery",
      title: "Interview Preparation",
      desc: "Comprehensive preparation covering real agency interview questions, live technical ad manager scenario walkthroughs, and case study drills.",
      milestone: "Scenario & Live Campaign Drills",
      icon: BookOpen
    },
    {
      step: "04",
      badge: "Boardroom Simulation",
      title: "Mock Interview Sessions",
      desc: "Rigorous technical and HR mock interview rounds with seasoned agency directors offering actionable, constructive feedback to build workplace confidence.",
      milestone: "Director-Level Feedback",
      icon: Users
    },
    {
      step: "05",
      badge: "Workplace Readiness",
      title: "Job Readiness Training",
      desc: "Professional agency deliverables training, daily client reporting protocols, stakeholder communication etiquette, and seamless onboarding prep.",
      milestone: "Agency SLAs & Client Etiquette",
      icon: Briefcase
    },
    {
      step: "06",
      badge: "Recruitment Drives",
      title: "Placement Assistance",
      desc: "Dedicated placement cell actively connecting you with direct interview drives across 120+ partner marketing agencies and corporate brands.",
      milestone: "120+ Agency Placement Drives",
      icon: Rocket
    }
  ];

  // Section 15: Who Can Join (Page 16 of Client Syllabus)
  const whoCanJoinList = [
    {
      num: "01",
      title: "Students",
      desc: "Acquire industry relevant skills while you study.",
      icon: GraduationCap
    },
    {
      num: "02",
      title: "Freshers",
      desc: "Learn practically and get prepared for your first job.",
      icon: Rocket
    },
    {
      num: "03",
      title: "Professionals",
      desc: "Enhance your skills and make career progress.",
      icon: Briefcase
    },
    {
      num: "04",
      title: "Entrepreneurs",
      desc: "Get to learn how to promote your business and reach more customers through online mediums.",
      icon: Building2
    },
    {
      num: "05",
      title: "Freelancers",
      desc: "Gain skills to offer your own services in digital marketing.",
      icon: Laptop
    },
    {
      num: "06",
      title: "Career Changers",
      desc: "Kick start your career in the booming digital marketing industry.",
      icon: Compass
    }
  ];

  // Getting Started 4 Steps (Pages 20-21) - Enhanced with Icons & Milestones
  const gettingStartedSteps = [
    {
      step: "01",
      title: "Enquiry for the Course",
      subtitle: "Step 01 • Connect",
      desc: "Approach Upsera Academy via website enquiry, phone number, or WhatsApp to get complete course syllabus, fee structure, and upcoming batch details.",
      icon: MessageSquare,
      highlights: ["Instant Syllabus & Brochure", "Fast 15-Min Callback"],
      cta: "Quick Enquiry",
      link: "#enquire-now"
    },
    {
      step: "02",
      title: "Course Guidance",
      subtitle: "Step 02 • Counseling",
      desc: "Meet our senior digital marketing mentors to evaluate your background, understand industry career scope, and map your personalized learning track.",
      icon: Compass,
      highlights: ["Free Profile Evaluation", "Placement Roadmap"],
      cta: "Talk to Expert",
      link: "#enquire-now"
    },
    {
      step: "03",
      title: "Select Your Course",
      subtitle: "Step 03 • Track Selection",
      desc: "Choose the specialized channel modules that suit your career path, along with flexible weekday or weekend practical batch schedules.",
      icon: Target,
      highlights: ["Flexible Batch Timings", "Live Client Project Scope"],
      cta: "Select Batch",
      link: "#enquire-now"
    },
    {
      step: "04",
      title: "Register For Admission",
      subtitle: "Step 04 • Onboarding",
      desc: "Complete the simple registration details to confirm your seat, receive student LMS credentials, and step into agency-grade live training.",
      icon: Rocket,
      highlights: ["Student LMS & Tools Access", "Welcome Orientation Kit"],
      cta: "Confirm Seat",
      link: "#enquire-now"
    }
  ];

  // FAQ Categories for Kraftshala-Style Tab Filtering
  const faqCategories = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'internship', label: 'Screening & Labs' },
    { id: 'placements', label: 'Placement' },
    { id: 'fees', label: 'Fee' }
  ];

  // All 16 Updated FAQs (Pages 21-25) - Categorized
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. Which is the best digital marketing course in Coimbatore?",
      a: "The best digital marketing course in coimbatore must provide you with an updated syllabus, training, live project work, guidance from experts, and internship opportunities. You get career-oriented digital marketing training at Upsera Academy with practical training."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. How long is a digital marketing course in Coimbatore?",
      a: "The duration may vary based on the training institute and syllabus of that particular course. The learning program at Upsera Academy consists of 1 month of training and then 2 months of internship."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the digital marketing course fees in Coimbatore?",
      a: "Course fees may vary based on syllabus, duration of training, practical sessions, and internship. Contact Upsera Academy for further information regarding course fee details."
    },
    {
      id: 4,
      categories: ["all", "eligibility"],
      q: "4. Is it possible to learn digital marketing without coding skills?",
      a: "Yes. Digital marketing does not require coding skills. Mostly digital marketing activities include marketing strategies, creation of content, SEO, advertisements, and analysis of data."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who is eligible to enroll for a digital marketing course?",
      a: "Students, freshers, professionals, entrepreneurs, freelancers, and career switchers can join the digital marketing course. Computer and internet knowledge would be helpful."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. Which subjects are taught in a digital marketing course?",
      a: "Subjects included in a digital marketing course are SEO, AEO, GEO, social media marketing, Google Ads, PPC marketing, email marketing, content marketing, web analytics, affiliate marketing, and AI marketing tools."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is digital marketing a good career choice in Coimbatore?",
      a: "Yes. Digital marketing provides career choices in IT firms, digital marketing agencies, startups, ecommerce, etc."
    },
    {
      id: 8,
      categories: ["all", "training", "internship"],
      q: "8. What do I get to learn from SEO training in Coimbatore?",
      a: "With Upsera Academy, your SEO training in Coimbatore would include Keyword Research, On Page SEO, Off Page SEO, Technical SEO, Local SEO and Website Optimisation."
    },
    {
      id: 9,
      categories: ["all", "internship"],
      q: "9. Will I have an internship after completion of the course?",
      a: "In the learning program of Upsera Academy, there is a provision for a 2-month internship after 1 month of training period."
    },
    {
      id: 10,
      categories: ["all", "placements"],
      q: "10. Do freshers get jobs on completion of digital marketing course?",
      a: "Yes. Freshers can seek employment as a Digital Marketing Executive, SEO Executive, Social Media Executive, Content Marketing Executive, and PPC Analyst."
    },
    {
      id: 11,
      categories: ["all", "fees"],
      q: "11. What certificate will I get on completing the course?",
      a: "On successfully completing the course, students get a course completion certificate from Upsera Academy."
    },
    {
      id: 12,
      categories: ["all", "placements", "eligibility"],
      q: "12. Can I work as a freelancer after taking up the digital marketing course?",
      a: "Yes. You can be a freelance digital marketer and offer your services including SEO, social media management, Google Ads, content marketing, and email marketing."
    },
    {
      id: 13,
      categories: ["all", "eligibility"],
      q: "13. Is the digital marketing course suitable for businessmen?",
      a: "Yes. The digital marketing course will suit entrepreneurs and businessmen who can promote their products or goods to reach out to their customers."
    },
    {
      id: 14,
      categories: ["all", "placements"],
      q: "14. What are the career opportunities after completing the digital marketing course?",
      a: "Some career options you may consider include Digital Marketing Executive, SEO Specialist, Social Media Manager, Google Ads Specialist, PPC Analyst, Email Marketing Specialist, and Digital Marketing Consultant."
    },
    {
      id: 15,
      categories: ["all", "training", "internship"],
      q: "15. Why do I need to take up a digital marketing course at Upsera Academy in Coimbatore?",
      a: "There are many reasons like practical classes, updated courses, expert guidance, live projects, internships, certification and placement assistance that make us stand out."
    },
    {
      id: 16,
      categories: ["all", "eligibility"],
      q: "16. Can I join the digital marketing course before receiving my degree certificate?",
      a: "Yes. Students who have completed their final exams can apply even if they are waiting for their degree certificates. Contact our admission team for more details."
    }
  ];

  const filteredFaqs = faqs.filter(f => {
    const matchesCategory = activeFaqCategory === 'all' || f.categories.includes(activeFaqCategory);
    const matchesSearch = faqSearchQuery.trim() === '' || 
      f.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
      f.a.toLowerCase().includes(faqSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 overflow-hidden relative selection:bg-brand selection:text-white">
      {/* Ambient Brand Glows */}
      <div className="brand-glow glow-1"></div>
      <div className="brand-glow glow-2"></div>
      <div className="brand-glow glow-3"></div>
      <div className="brand-glow glow-4"></div>

      {/* Mobile Sidebar Menu */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[200] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-[210] transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} 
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
            <div className="h-px bg-gray-100 my-2"></div>
            <a 
              href="#enquire-now" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="bg-brand text-white text-center py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md font-bold"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      </div>

      {/* Top Header & Hero Area */}
      <div 
        className="w-full bg-top bg-no-repeat [-webkit-mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
        style={{ 
          backgroundImage: `url(${courseHeroBg})`, 
          backgroundSize: '100% auto' 
        }}
      >
        {/* Navigation Bar */}
        <header className="custom-header">
          <div className="logo-container">
            <Link to="/">
              <img src="/logo.png" alt="Upsera Logo" className="custom-logo" />
            </Link>
          </div>
          <nav className="nav-pill hidden md:flex">
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <Link to="/course" className="text-brand font-bold">Courses</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#enquire-now" className="btn-enroll hidden md:block">
              Enquire Now
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(true)} 
              className="md:hidden text-brand p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-gray-200 transition"
            >
              <Menu size={28} />
            </button>
          </div>
        </header>

        {/* Hero Section (Pages 1 & 2 of PDF) */}
        <section className="relative w-full pt-4 pb-14 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
              <Link to="/" className="hover:text-brand font-medium">Home</Link>
              <span>/</span>
              <Link to="/course" className="hover:text-brand font-medium">Courses</Link>
              <span>/</span>
              <span className="text-brand font-bold">Digital Marketing Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light animate-pulse" />
                  <span>Digital Marketing Training in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Best AI Digital Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Course in Coimbatore</span>
                </h1>

                <p className="text-lg sm:text-xl font-bold text-gray-800 mb-3">
                  Learn Digital Marketing. Build your Career
                </p>

                <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-medium max-w-2xl">
                  Learn SEO, Google Ads, social media marketing and also relevant AI tools with the Best Digital Marketing Course in Coimbatore at Upsera Academy. Acquire strong practical skills to grow businesses online &amp; build your career.
                </p>

                {/* Rating & Highlight Bar */}
                <div className="flex items-center gap-4 flex-wrap mb-7 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs w-full sm:w-auto">
                  <div className="flex items-center gap-1.5 pr-4 border-r border-slate-200">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-xs font-black text-gray-900">4.9/5</span>
                    <span className="text-[11px] text-gray-500 font-semibold">(250+ Reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-brand">
                    <Award size={16} className="text-brand-light" />
                    <span>ISO 9001:2015 Certified Institute</span>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                  <a 
                    href="#enquire-now"
                    className="bg-brand hover:bg-brand-light text-white font-black py-4 px-8 rounded-full shadow-lg shadow-brand/25 hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-sm sm:text-base cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight size={18} />
                  </a>
                  <a 
                    href="tel:+919360514241"
                    className="bg-white hover:bg-gray-50 text-brand font-bold py-4 px-7 rounded-full border border-gray-200 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Phone size={17} />
                    <span>Contact Upsera Academy</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Showcase */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-6 lg:mt-0">
                <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[32px] overflow-hidden bg-gradient-to-b from-indigo-100/60 to-white border-2 border-white shadow-2xl flex items-end justify-center p-4">
                  <img 
                    src={boy2Img} 
                    alt="Upsera Digital Marketing Learner" 
                    className="w-full h-auto object-contain relative z-10 drop-shadow-xl" 
                  />

                  {/* Floating Trust Badge 1 */}
                  <div className="absolute top-6 left-4 z-20 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-bounce [animation-duration:3s]">
                    <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-bold">
                      <Zap size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-900">30% Theory · 70% Practical</div>
                      <div className="text-[10px] text-gray-500 font-bold">Hands-on Ad Campaigns</div>
                    </div>
                  </div>

                  {/* Floating Trust Badge 2 */}
                  <div className="absolute bottom-8 right-4 z-20 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl p-3.5 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-900">1 Mo Training + 2 Mo Internship</div>
                      <div className="text-[10px] text-brand-light font-bold">100% Placement Support</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-12 py-10">
        
        {/* Section 2: Our Learning Approach (Page 2) */}
        <section className="mb-24 relative">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-black tracking-wider uppercase mb-3 shadow-xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Upsera Proven Methodology</span>
            </div>
            
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand tracking-tight">
                Our Learning Approach
              </h2>
              <img src={underlineImg} alt="underline" className="w-[160px] mt-1 object-contain" />
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              At Upsera Academy, we follow a <strong>30% theory | 70% practical</strong> learning model, combining one month of focused training with two months of internship experience. This enables our learners to achieve good knowledge in their subject areas, gain hands-on experience, perform various assignments &amp; get exposure to the industry.
            </p>
          </div>

          {/* Part 1: Interactive Visual Ratio Bar & Comparison Cards */}
          <div className="mb-14">
            
            {/* Visual Ratio Progress Bar */}
            <div className="max-w-4xl mx-auto mb-8 bg-slate-100 p-2 rounded-2xl sm:rounded-full border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="w-full sm:w-[30%] bg-gradient-to-r from-slate-700 to-indigo-900 text-white py-3 px-5 rounded-xl sm:rounded-full flex items-center justify-between shadow-xs">
                  <span className="text-xs font-black uppercase tracking-wider">30% Theory</span>
                  <span className="text-[11px] font-bold text-indigo-200 bg-white/10 px-2 py-0.5 rounded-md">Foundations</span>
                </div>
                <div className="w-full sm:w-[70%] bg-gradient-to-r from-brand via-brand-light to-indigo-600 text-white py-3 px-6 rounded-xl sm:rounded-full flex items-center justify-between shadow-md">
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2">
                    <Zap size={16} className="text-amber-300" />
                    <span>70% Practical Live Work</span>
                  </span>
                  <span className="text-[11px] font-extrabold text-amber-200 bg-black/20 px-2.5 py-0.5 rounded-md">Live Agency Projects</span>
                </div>
              </div>
            </div>

            {/* Split Comparison Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto items-stretch">
              
              {/* Card 1: 30% Theory Foundations (5 cols) */}
              <div className="lg:col-span-5 bg-gradient-to-b from-white to-slate-50/80 rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                      Phase 1 Component
                    </span>
                    <span className="text-3xl font-black text-slate-800">30%</span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4 font-bold shadow-xs">
                    <BookOpen size={24} />
                  </div>

                  <h3 className="text-xl font-black text-gray-900 mb-2">
                    Core Theory &amp; Strategy
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-6">
                    Master the architectural principles, consumer psychology, and algorithmic mechanics before spending money on live ads.
                  </p>

                  <ul className="space-y-3 pt-4 border-t border-slate-100 text-xs sm:text-sm text-gray-700 font-semibold">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-slate-500 shrink-0 mt-0.5" />
                      <span>Marketing Funnels (AIDA Model) &amp; Customer Journey</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-slate-500 shrink-0 mt-0.5" />
                      <span>Search Crawler Architecture &amp; Ranking Signals</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-slate-500 shrink-0 mt-0.5" />
                      <span>STP Framework, Brand Tone &amp; Buyer Persona formulation</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-slate-500 shrink-0 mt-0.5" />
                      <span>Deep Competitor Research &amp; Market Gap Identification</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Classroom Interactive Lectures</span>
                  <span className="text-brand font-black">1:1 Doubts Cleared</span>
                </div>
              </div>

              {/* Card 2: 70% Practical Mastery (7 cols - Dominant Card) */}
              <div className="lg:col-span-7 bg-gradient-to-br from-[#1b1747] via-[#262262] to-[#36308a] rounded-3xl p-7 sm:p-9 text-white shadow-xl relative overflow-hidden flex flex-col justify-between border border-indigo-400/30">
                {/* Glow & Backdrop decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-amber-300 bg-amber-400/15 border border-amber-300/30 px-3.5 py-1 rounded-full flex items-center gap-1.5">
                      <Sparkles size={13} className="text-amber-300" />
                      <span>The Upsera Differentiator</span>
                    </span>
                    <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-white">
                      70%
                    </span>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md text-amber-300 flex items-center justify-center mb-5 font-bold border border-white/15 shadow-inner">
                    <Target size={28} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                    Practical Drills &amp; Live Campaigns
                  </h3>
                  <p className="text-xs sm:text-base text-indigo-100 leading-relaxed font-medium mb-6">
                    You don't just watch videos—you create live Meta Ads, launch real Google Search ads, fix technical SEO bugs on actual websites, and analyze live user conversions.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-100 font-medium">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-300 shrink-0 mt-0.5" />
                      <span><strong>Real Ad Budgets:</strong> Setup Meta &amp; Google Ad dashboards</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-300 shrink-0 mt-0.5" />
                      <span><strong>SEO Audits:</strong> Screaming Frog, GSC &amp; SEMrush workflows</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-300 shrink-0 mt-0.5" />
                      <span><strong>AEO &amp; GEO:</strong> Schema markup &amp; AI Answer Engine optimization</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-300 shrink-0 mt-0.5" />
                      <span><strong>Live Analytics:</strong> GA4 custom tracking &amp; Looker Studio reports</span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-indigo-200 font-bold flex-wrap gap-2">
                  <span className="flex items-center gap-1.5"><BadgeCheck size={16} className="text-amber-300" /> Agency-Ready Practical Standard</span>
                  <span className="bg-white/15 px-3 py-1 rounded-full text-white text-[11px] font-black">Verified Capstone Output</span>
                </div>
              </div>

            </div>
          </div>

          {/* Part 2: The 2-Phase Timeline (1 Month Training ➔ 2 Months Internship) */}
          <div className="max-w-6xl mx-auto bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/40 rounded-3xl p-6 sm:p-10 border border-brand/15 shadow-md">
            
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-black uppercase tracking-widest text-brand-light bg-indigo-50 px-3.5 py-1 rounded-full inline-block mb-2">
                Your 3-Month Career Progression
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-brand tracking-tight">
                1 Month Structured Training + 2 Months Real Project Internship
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Stage 1: 1 Month Training (5 cols) */}
              <div className="md:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-brand text-white font-black text-xs flex items-center justify-center shadow-xs">
                      M1
                    </span>
                    <span className="text-xs font-black text-brand bg-brand/5 px-3 py-1 rounded-full border border-brand/15">
                      First 30 Days
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-gray-900 mb-1">
                    1 Month Focused Training
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold mb-4">
                    Intensive Instructor-Led Classes &amp; Hands-on Lab Drills
                  </p>

                  <ul className="space-y-2.5 text-xs text-gray-600 font-medium">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-brand shrink-0 mt-0.5" />
                      <span>Complete coverage of all 9 comprehensive syllabus modules</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-brand shrink-0 mt-0.5" />
                      <span>Daily interactive classroom sessions with live doubt resolution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-brand shrink-0 mt-0.5" />
                      <span>Master 15+ industry tools including Meta Ads, GA4, GTM &amp; SEMrush</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-brand shrink-0 mt-0.5" />
                      <span>Hands-on weekly assignments graded by senior digital marketers</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-bold text-gray-400">
                  Target: Complete Conceptual &amp; Tool Readiness
                </div>
              </div>

              {/* Stage Connector Arrow (2 cols on desktop) */}
              <div className="md:col-span-2 flex flex-col items-center justify-center my-2 md:my-0">
                <div className="w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20 animate-pulse">
                  <ArrowRight size={22} className="rotate-90 md:rotate-0" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-brand mt-2 text-center">
                  Direct Promotion to Live Projects
                </span>
              </div>

              {/* Stage 2: 2 Months Internship (5 cols) */}
              <div className="md:col-span-5 bg-white rounded-2xl p-6 border-2 border-indigo-200 shadow-md flex flex-col justify-between h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[9.5px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                  Real Client Work
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                      M2-3
                    </span>
                    <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                      Next 60 Days
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-gray-900 mb-1">
                    2 Months Real Project Internship
                  </h4>
                  <p className="text-xs text-indigo-600 font-semibold mb-4">
                    Commercial Experience Working on Active Business Accounts
                  </p>

                  <ul className="space-y-2.5 text-xs text-gray-600 font-medium">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                      <span>Execute real ad campaigns and manage actual client ad budgets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                      <span>Conduct commercial SEO site audits and track live Google ranking gains</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                      <span>Build a verified portfolio containing real ROI proofs &amp; case studies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                      <span>Earn official Internship Experience Certificate from Upsera Academy</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-indigo-600">
                  <span>Target: Interview &amp; Job Ready</span>
                  <span className="flex items-center gap-1"><ShieldCheck size={13} /> Verified Experience</span>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* Section 3: Student Success Stories (Page 3 of PDF) */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs font-black tracking-wider uppercase mb-3">
              <Award size={14} className="text-brand-light" />
              <span>Verified Career Transformations</span>
            </div>
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand">
                Success story of 4 students
              </h2>
              <img src={underlineImg} alt="underline" className="w-[160px] mt-1 object-contain" />
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              Real learners who upgraded their capabilities, executed commercial projects during internship, and launched high-growth careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentSuccessStories.map((student, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-24 h-24 rounded-2xl mx-auto mb-4 overflow-hidden border-2 border-brand/20 p-1 bg-slate-50 group-hover:border-brand transition shadow-xs">
                    <img 
                      src={student.image} 
                      alt={student.name} 
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  
                  <div className="text-center mb-3">
                    <span className="text-[10px] font-black uppercase text-brand-light bg-indigo-50 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                      {student.highlight}
                    </span>
                    <h3 className="text-lg font-black text-gray-900">{student.name}</h3>
                    <div className="text-xs font-bold text-brand">{student.role}</div>
                    <div className="text-[11px] text-gray-500 font-semibold">{student.company}</div>
                  </div>

                  <p className="text-xs text-gray-600 italic leading-relaxed text-center mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{student.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black">
                  <span className="text-gray-400 font-semibold">Verified CTC</span>
                  <span className="text-brand bg-brand/5 border border-brand/10 px-3 py-1 rounded-lg">{student.package}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: What Is Digital Marketing? (Page 3) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-[#262262]/5 via-indigo-50/40 to-white rounded-[32px] p-6 sm:p-10 md:p-14 border border-brand/10 shadow-sm">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col items-center text-center mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand">
                  What Is Digital Marketing?
                </h2>
                <img src={underlineImg} alt="underline" className="w-[160px] mt-1 object-contain" />
              </div>

              <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
                <p>
                  Digital marketing is described as the promotion of the products/services/brands using digital/online media such as search engines, social networking sites, websites, emails, and online advertisements. Digital marketing helps a company to communicate with its targeted audience, learn about the behaviour of the customers, create brand awareness and lead generation using digital marketing strategies.
                </p>
                <p>
                  Digital marketing, unlike other marketing techniques, offers performance measurement, audience targeting, and reaching out to the customers from various geographic locations. Small businesses as well as big companies benefit from digital marketing.
                </p>
              </div>

              {/* 3 Core Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 pt-8 border-t border-brand/10">
                <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-100">
                  <div className="flex items-center gap-2.5 text-brand font-bold text-base mb-2">
                    <Target size={18} />
                    <span>Audience Targeting</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Reach prospective customers based on precise demographics, search queries, interests, and purchase intent.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-100">
                  <div className="flex items-center gap-2.5 text-brand font-bold text-base mb-2">
                    <BarChart3 size={18} />
                    <span>Measurable ROI</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Track every rupee spent with transparent conversion analytics, ROAS monitoring, and clear KPI reports.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-100">
                  <div className="flex items-center gap-2.5 text-brand font-bold text-base mb-2">
                    <Globe size={18} />
                    <span>Geographic Reach</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Expand visibility from local Google Map Packs in Coimbatore to national and international markets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Types of Digital Marketing (Pages 4 & 5) - Asymmetrical Visual Bento Engine */}
        <section className="mb-24 scroll-mt-20" id="types-of-digital-marketing">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>5 Core Growth Engines</span>
            </div>
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight">
                Types of Digital Marketing
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1 object-contain" />
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              Digital marketing consists of numerous types of channels, strategies &amp; campaigns that assist organizations in meeting their marketing goals. Each of them serves a certain aim &amp; can be used to increase website visibility, customer interaction, or sales.
            </p>
          </div>

          {/* Asymmetrical Visual Bento Grid (12-column system) */}
          <div className="grid grid-cols-12 gap-6">
            {/* Card 1: SEO - Wide Hero Bento Card (col-span-12 lg:col-span-7) */}
            <div className="col-span-12 lg:col-span-7 bg-gradient-to-br from-indigo-50/70 via-white to-slate-50/80 rounded-3xl p-6 sm:p-8 border border-indigo-100/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand bg-white border border-indigo-100 px-3 py-1 rounded-full shadow-2xs">
                    01 • Organic Search Engine
                  </span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100/70 px-2.5 py-0.5 rounded-md">
                    Compounding Traffic
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Search size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 group-hover:text-brand transition-colors">
                      Search Engine Optimization (SEO)
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">Free organic buyer traffic that compounds over time</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-5">
                  SEO is the process of increasing website ranking &amp; online visibility by optimizing its contents as well as performance for search engines. It is comprised of keyword research, on-page optimization, technical SEO, content optimization, and link building.
                </p>

                {/* Simulated Google SERP Preview */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs mb-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-black text-brand">G</div>
                    <span className="text-[11px] text-gray-400 font-medium truncate">https://upsera.com &gt; course &gt; digital-marketing</span>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-indigo-800 hover:underline cursor-pointer mb-1 leading-snug">
                    #1 Best AI Digital Marketing Course in Coimbatore | Upsera Academy
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-2.5">
                    Industry-certified 3-month AI Digital Marketing course with 70% live labs. Master SEO, Meta Ads, Google Ads &amp; GA4 with guaranteed 2-month internship.
                  </p>
                  <div className="flex items-center gap-3 text-[10px] sm:text-[11px] flex-wrap font-semibold">
                    <span className="text-amber-500">★★★★★ 4.9 (480+ Reviews)</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-brand font-bold bg-indigo-50 px-2 py-0.5 rounded">Ranked #1 on Google Page 1</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-indigo-100/70 flex items-center justify-between text-xs text-brand font-bold flex-wrap gap-2">
                <span className="flex items-center gap-1.5"><CheckCircle2 size={16} /> Technical SEO &amp; Core Web Vitals Lab Included</span>
                <span className="text-gray-400 font-normal">70% Practical</span>
              </div>
            </div>

            {/* Card 2: SEM - Google Ads Search Intent (col-span-12 lg:col-span-5) */}
            <div className="col-span-12 lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand bg-indigo-50 px-3 py-1 rounded-full">
                    02 • Paid Search Intent
                  </span>
                  <span className="text-[10px] font-bold text-brand bg-indigo-50/80 border border-indigo-200/60 px-2.5 py-0.5 rounded-md">
                    Instant Traffic
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Globe size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-brand transition-colors">
                      Search Engine Marketing (SEM)
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">High-intent Google Ads placement</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-5">
                  Search Engine Marketing includes promoting a website through placing creative advertisements on search engine sites such as Google. Companies have an opportunity to advertise their websites for particular search queries and reach people interested in buying particular goods or services.
                </p>

                {/* Simulated Google Sponsored Ad */}
                <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200/90 shadow-2xs mb-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">Sponsored</span>
                    <span className="text-[11px] text-gray-400 font-medium">upsera.com/adwords</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900 mb-1">
                    Certified Digital Marketing Training • 100% Placement
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-200/60 text-center">
                    <div className="bg-white p-2 rounded-lg border border-slate-200/60">
                      <div className="text-[10px] text-gray-400 font-semibold">Quality Score</div>
                      <div className="text-sm font-black text-brand">10 / 10</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-slate-200/60">
                      <div className="text-[10px] text-gray-400 font-semibold">Avg. CPC Reduction</div>
                      <div className="text-sm font-black text-brand">-42%</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-brand font-bold">
                <span className="flex items-center gap-1.5"><CheckCircle2 size={16} /> Live Ad Spend Management</span>
                <span className="text-gray-400 font-normal">Real Budgets</span>
              </div>
            </div>

            {/* Card 3: SMM - Social Media Marketing (col-span-12 sm:col-span-6 lg:col-span-4) */}
            <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand bg-indigo-50 px-3 py-1 rounded-full">
                    03 • Social Reach
                  </span>
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-md">
                    Brand Virality
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Share2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 group-hover:text-brand transition-colors">
                      Social Media Marketing (SMM)
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">Organic reach &amp; reels distribution</p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                  Social Media Marketing includes promotion of the brand through platforms such as Instagram, LinkedIn, Facebook &amp; YouTube. It encompasses posting of stories, viral reels, and running campaigns to engage audiences.
                </p>

                {/* Simulated Social Engagement Mockup */}
                <div className="bg-gradient-to-br from-indigo-50/60 to-purple-50/40 rounded-2xl p-4 border border-indigo-100/70 mb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand mb-2">
                    <span>Reels Engagement Lab</span>
                    <span className="text-[10px] bg-white px-2 py-0.5 rounded-full shadow-2xs">Viral Hook</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-white p-2 rounded-xl border border-indigo-100/60">
                      <div className="text-base font-black text-brand">125K+</div>
                      <div className="text-[10px] text-gray-500">Video Reach</div>
                    </div>
                    <div className="bg-white p-2 rounded-xl border border-indigo-100/60">
                      <div className="text-base font-black text-brand">5.2K</div>
                      <div className="text-[10px] text-gray-500">Saves &amp; Shares</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-brand font-bold">
                <CheckCircle2 size={16} />
                <span>Canva, CapCut &amp; Meta Suite</span>
              </div>
            </div>

            {/* Card 4: PPC - Pay-Per-Click Performance (col-span-12 sm:col-span-6 lg:col-span-4) */}
            <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand bg-indigo-50 px-3 py-1 rounded-full">
                    04 • Performance Ads
                  </span>
                  <span className="text-[10px] font-bold text-brand bg-indigo-50/80 border border-indigo-200/60 px-2 py-0.5 rounded-md">
                    Direct Response
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <MousePointerClick size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 group-hover:text-brand transition-colors">
                      Pay-Per-Click Advertising (PPC)
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">ROAS-focused conversion ads</p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                  PPC is the practice of paying whenever a user clicks on the advertised website. In PPC advertising, Google Ads and social media advertising networks provide a platform to reach targeted buyer audiences.
                </p>

                {/* Simulated ROAS Performance Simulator */}
                <div className="bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 mb-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2 text-[10px] font-semibold text-slate-400">
                    <span>Performance Campaign Spend</span>
                    <span className="text-emerald-400 font-bold">● Active Scaling</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400">Revenue Generated</div>
                      <div className="text-base font-black text-white">₹1,18,500</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400">Net Lab ROAS</div>
                      <div className="text-base font-black text-amber-300">4.74x</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-brand font-bold">
                <CheckCircle2 size={16} />
                <span>Target CPA &amp; ROAS Optimization</span>
              </div>
            </div>

            {/* Card 5: Email Marketing - Automated Retention (col-span-12 lg:col-span-4) */}
            <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand bg-indigo-50 px-3 py-1 rounded-full">
                    05 • Retention &amp; CRM
                  </span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100/70 px-2 py-0.5 rounded-md">
                    Zero Ad Spend
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 group-hover:text-brand transition-colors">
                      Email Marketing
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold">Automated drip funnels &amp; newsletters</p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                  Email marketing is the process through which businesses can communicate with their customers and prospective customers by means of an email campaign. This includes sending newsletters, automated sequences, and promotions.
                </p>

                {/* Simulated Automated Drip Sequence */}
                <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/80 mb-4">
                  <div className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-2">
                    Automated Drip Sequence
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/60 font-semibold text-slate-700">
                      <span>1. Welcome Lead Magnet</span>
                      <span className="text-indigo-600 text-[10px] font-bold">Instant</span>
                    </div>
                    <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/60 font-semibold text-slate-700">
                      <span>2. 3-Day Problem Solver</span>
                      <span className="text-indigo-600 text-[10px] font-bold">Nurture</span>
                    </div>
                    <div className="flex items-center justify-between bg-indigo-50/80 px-2.5 py-1.5 rounded-lg border border-indigo-100 font-bold text-brand">
                      <span>3. Conversion Offer</span>
                      <span className="text-brand text-[10px] font-black">42.8% Open</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-brand font-bold">
                <CheckCircle2 size={16} />
                <span>Mailchimp &amp; Klaviyo Workflows</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: NEW - What are the Common things one can Learn (Pages 6 & 7) */}
        {/* SEO + SMM + SEM + PPC + Email Channel Explorer */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs font-black tracking-wider uppercase mb-3">
              <Layers size={14} className="text-brand-light" />
              <span>Channel Specializations Breakdown</span>
            </div>
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand">
                What You Will Learn in Each Domain
              </h2>
              <img src={underlineImg} alt="underline" className="w-[160px] mt-1 object-contain" />
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              Explore the exact practical competencies covered across Search Engine Optimization, Social Media Marketing, Search Engine Marketing, PPC Advertising, and Email Marketing.
            </p>

            {/* Channel Tabs */}
            <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
              {[
                { id: 'seo', label: 'SEO Course' },
                { id: 'smm', label: 'SMM (Social Media)' },
                { id: 'sem', label: 'SEM (Google Ads)' },
                { id: 'ppc', label: 'PPC Advertising' },
                { id: 'email', label: 'Email Marketing' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveChannelTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer ${activeChannelTab === tab.id ? 'bg-brand text-white shadow-md scale-105' : 'bg-slate-100 text-gray-600 hover:bg-slate-200'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Channel Details Box */}
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-white to-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-md">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  {channelCurriculum[activeChannelTab].badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                  Common Things Learned in {channelCurriculum[activeChannelTab].name}
                </h3>
              </div>
            </div>

            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium mb-6">
              {channelCurriculum[activeChannelTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-slate-200">
              {channelCurriculum[activeChannelTab].items.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-brand/10 text-brand flex items-center justify-center font-black text-xs shrink-0">
                    {idx + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-800">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-brand font-bold flex-wrap gap-2">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} /> Fully Covered in 70% Practical Labs</span>
              <a href="#enquire-now" className="underline hover:text-brand-light">Enquire About This Module &rarr;</a>
            </div>
          </div>
        </section>

        {/* Section 7: Popular Career Roles & Career Pathways (Page 5) - Compact Master-Detail Navigator */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Career Pathways &amp; Industry Placement</span>
            </div>
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight">
                Career Opportunities After Completing Digital Marketing Course
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium mb-4">
              Explore high-demand career tracks our graduates step into across leading performance agencies in Coimbatore and remote multinational brands.
            </p>

            {/* Compact Single-Line Stats Pill Strip */}
            <div className="inline-flex items-center justify-center gap-3 sm:gap-6 px-5 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-2xs flex-wrap">
              <span className="flex items-center gap-1.5 font-bold text-brand">
                <TrendingUp size={14} /> 45% YoY Demand Surge
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 font-bold text-brand">
                <Briefcase size={14} /> ₹4.5L – ₹8.5L Avg. Trajectory
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 font-bold text-brand">
                <Building2 size={14} /> 120+ Placement Partners
              </span>
            </div>
          </div>

          {/* Compact Category Filter Pills */}
          <div className="flex items-center justify-start md:justify-center gap-1.5 overflow-x-auto pb-2 mb-6 no-scrollbar">
            {careerFilterCategories.map((cat) => {
              const isActive = selectedCareerCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCareerCategorySelect(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-slate-200/90 hover:bg-slate-50 hover:text-brand'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Compact Master-Detail Career Cockpit (Low Height ~460px) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: Role Selector Directory (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-2 max-h-[440px] overflow-y-auto pr-1">
              {filteredCareerRoles.map((role) => {
                const RoleIcon = role.icon;
                const isSelected = activeCareerRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => setActiveCareerRoleId(role.id)}
                    className={`p-3 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-brand text-white border-brand shadow-md scale-[1.01]'
                        : 'bg-white text-gray-800 border-slate-200/80 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-indigo-50 text-brand'
                      }`}>
                        <RoleIcon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold truncate">
                          {role.title}
                        </div>
                        <div className={`text-[10px] truncate ${isSelected ? 'text-indigo-200' : 'text-gray-400'}`}>
                          {role.level}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[11px] font-black px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-brand'
                    }`}>
                      {role.salary.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Selected Role Dossier (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm flex flex-col justify-between relative overflow-hidden">
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-indigo-500 to-brand-light" />

              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold text-brand bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-md">
                    {activeCareerRole.level}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-brand bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                    <Sparkles size={11} className="text-brand-light" />
                    {activeCareerRole.highlight}
                  </span>
                </div>

                {/* Title + Salary */}
                <div className="flex items-baseline justify-between gap-4 mb-3 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">
                    {activeCareerRole.title}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-brand font-black text-xs border border-indigo-100">
                    <Briefcase size={13} />
                    <span>{activeCareerRole.salary}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-4">
                  {activeCareerRole.desc}
                </p>

                {/* Core Tools */}
                <div className="mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    Key Tools &amp; Competencies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCareerRole.tools.map((t, idx) => (
                      <span key={idx} className="text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Hiring Demand & CTA */}
              <div className="pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-700 font-semibold">
                  <BadgeCheck size={16} className="text-brand shrink-0" />
                  <span className="text-[11px] sm:text-xs">{activeCareerRole.hiringFact}</span>
                </div>
                <a
                  href="#enquire-now"
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-brand hover:bg-brand-light text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0"
                >
                  <span>Prepare for This Role</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Compact 1-Line Guidance Callout Strip */}
          <div className="mt-6 py-3 px-5 rounded-2xl bg-gradient-to-r from-brand to-indigo-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2 text-xs font-medium text-center sm:text-left">
              <UserCheck size={16} className="text-indigo-300 shrink-0 hidden sm:inline" />
              <span>Unsure which marketing track fits your profile? Get personalized 1:1 career counseling with senior mentors.</span>
            </div>
            <a
              href="#enquire-now"
              className="px-4 py-1.5 rounded-lg bg-white text-brand hover:bg-indigo-50 font-bold text-xs whitespace-nowrap transition-all shadow-2xs shrink-0"
            >
              Book Free 1:1 Call &rarr;
            </a>
          </div>
        </section>

        {/* Section 8: Outcomes of the Course (Pages 5 & 6) */}
        <section className="mb-24">
          <div className="bg-slate-900 text-white rounded-[32px] p-6 sm:p-10 md:p-14 relative overflow-hidden">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-black tracking-widest uppercase mb-3">
                <Target size={14} />
                <span>Measurable Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
                Outcomes of the Course
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm font-medium">
                By completing the AI Digital Marketing training at Upsera Academy, every student achieves six definite practical milestones:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {courseOutcomes.map((outcome, idx) => (
                <div 
                  key={idx} 
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-start gap-3.5 hover:bg-white/10 transition"
                >
                  <span className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 9: Why Learn at Upsera Academy & Why Choose Us? (Page 7) - Agency-First Master-Detail Studio */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>The Agency-First Learning Advantage</span>
            </div>
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Why Learn at Upsera Academy for Digital Marketing Classes in Coimbatore?
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              Compare the Old Classroom Way vs Upsera's Live Agency Standard — Select an advantage below to see how we train you differently:
            </p>
          </div>

          {/* Master-Detail Agency Studio Layout (Side-by-Side ~380px Compact Height) */}
          {(() => {
            const currentFocus = whyUpseraTransformations.find(f => f.id === activeWhyUpseraFocus) || whyUpseraTransformations[0];
            return (
              <div className="max-w-6xl mx-auto px-2 sm:px-0">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Left Column: 4 Interactive Advantage Selector Cards (5 cols) */}
                  <div className="md:col-span-5 flex flex-col gap-2.5 justify-between">
                    {whyUpseraTransformations.map((focus) => {
                      const isSelected = activeWhyUpseraFocus === focus.id;
                      const FocusIcon = focus.icon;
                      return (
                        <button
                          key={focus.id}
                          onClick={() => setActiveWhyUpseraFocus(focus.id)}
                          className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-brand text-white border-brand shadow-md scale-[1.01]'
                              : 'bg-white text-gray-800 border-slate-200/90 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-white/15 text-white' : 'bg-indigo-50 text-brand'
                            }`}>
                              <FocusIcon size={20} />
                            </div>
                            <div className="min-w-0">
                              <div className={`text-xs sm:text-sm font-bold truncate ${
                                isSelected ? 'text-white' : 'text-gray-900'
                              }`}>
                                {focus.label}
                              </div>
                              <div className={`text-[11px] font-medium truncate ${
                                isSelected ? 'text-indigo-200' : 'text-gray-500'
                              }`}>
                                {focus.upsera.metric}
                              </div>
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                          }`}>
                            ➔
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Interactive Agency Reality Cockpit (7 cols) */}
                  <div className="md:col-span-7 bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200 bg-white/10 border border-white/15 px-3 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-indigo-300" />
                          Upsera Agency Standard
                        </span>
                        <span className="text-xs font-black text-indigo-300 bg-indigo-500/20 px-3 py-0.5 rounded-md border border-indigo-400/20">
                          {currentFocus.upsera.metric}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-white mb-1.5 leading-snug">
                        {currentFocus.upsera.title}
                      </h3>
                      <div className="text-xs font-bold text-indigo-200 mb-5">
                        Live Agency Advantage: <span className="text-white font-extrabold underline decoration-indigo-400">{currentFocus.upsera.sub}</span>
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="space-y-3 mb-6">
                        {currentFocus.upsera.points.map((pt, uIdx) => (
                          <div key={uIdx} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed font-medium">
                            <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Contrast Pill + Action */}
                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="text-[11px] text-slate-300 bg-white/5 border border-white/10 px-3 py-2 rounded-xl w-full sm:w-auto">
                        <span className="text-rose-400 font-bold">✕ Ordinary Centers:</span> {currentFocus.traditional.verdict}
                      </div>
                      <a
                        href="#enquire-now"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-brand font-black text-xs transition-all shadow-md text-center flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <span>Experience Agency Labs</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>

                </div>

                {/* Bottom 4-Metric Proof Counter */}
                <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-2 border-r border-slate-100 last:border-r-0">
                    <div className="text-lg sm:text-xl font-black text-brand">70%</div>
                    <div className="text-[11px] text-gray-500 font-medium">Hands-On Agency Labs</div>
                  </div>
                  <div className="p-2 border-r border-slate-100 last:border-r-0">
                    <div className="text-lg sm:text-xl font-black text-brand">₹50,000+</div>
                    <div className="text-[11px] text-gray-500 font-medium">Live Ad Budgets Handled</div>
                  </div>
                  <div className="p-2 border-r border-slate-100 last:border-r-0">
                    <div className="text-lg sm:text-xl font-black text-brand">2 Months</div>
                    <div className="text-[11px] text-gray-500 font-medium">Commercial Internship</div>
                  </div>
                  <div className="p-2">
                    <div className="text-lg sm:text-xl font-black text-brand">120+</div>
                    <div className="text-[11px] text-gray-500 font-medium">Partner Hiring Network</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* Section 10: Course Modules & Course Overview (Pages 8-12) */}
        {/* Exactly Matching Upsera Standard Layout */}
        <section id="curriculum" className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-24 items-start">
          
          {/* Left: Course Modules Accordion */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col items-center mb-6">
              <h2 className="text-2xl font-bold text-brand">
                Course Modules
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-0 ml-6 object-contain" />
            </div>

            <div className="flex flex-col gap-3 w-full">
              {courseModules.map((module, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden shadow-md border border-slate-100">
                  {/* Accordion Header */}
                  <button
                    onClick={() => toggleModuleAccordion(idx)}
                    className="w-full bg-brand text-white py-4 px-6 flex items-center justify-between font-semibold text-left cursor-pointer hover:bg-brand-light transition-colors duration-200"
                  >
                    <span className="text-sm sm:text-base">{idx + 1}. {module.title}</span>
                    <ChevronDown 
                      size={20} 
                      className={`transition-transform duration-300 flex-shrink-0 ml-2 ${openModuleAccordion === idx ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  {/* Accordion Body */}
                  <div 
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: openModuleAccordion === idx ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="p-5 bg-slate-50/70 border-t border-slate-100">
                        <ul className="flex flex-col gap-2.5">
                          {module.topics.map((topic, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-2.5 text-gray-700 text-xs sm:text-sm font-medium">
                              <CheckCircle2 size={16} className="text-brand shrink-0 mt-0.5" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Course Overview */}
          <div className="flex flex-col items-center md:items-start sticky top-28">
            <div className="flex flex-col items-center mb-6">
              <h2 className="text-2xl font-bold text-brand">
                Course Overview
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-0 ml-6 object-contain" />
            </div>

            <div className="w-full bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5 text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              <p>
                The digital marketing course training in coimbatore comprises all those concepts, techniques, and tools that may be used to market an organization through digital channels. Learn about the different concepts like SEO, AEO, GEO, Social Media Marketing, Google Ads, PPC Marketing, and Email Marketing to become a digital marketer.
              </p>
              <p>
                This course will acquaint you with the concept of web analytics, artificial intelligence marketing tools, marketing campaign management, and performance evaluation. Due to practical exposure and live projects, you will learn to create marketing campaigns.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <Award size={18} className="text-brand-light" />
                  <span>ISO Certified</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <MonitorPlay size={18} className="text-brand-light" />
                  <span>Online & Offline Classes</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <Briefcase size={18} className="text-brand-light" />
                  <span>100% Placement Support</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <Users size={18} className="text-brand-light" />
                  <span>1:1 Doubt Clearing</span>
                </div>
              </div>

              <div className="pt-4">
                <a 
                  href="#enquire-now" 
                  className="w-full bg-brand hover:bg-brand-light text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <span>Download Detailed Syllabus & Enquire</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>

        </section>

        {/* Section 11: Tools & Technologies Mastered (Pages 12 & 13) */}
        {/* Redesigned: Unified Interactive Agency Tech Command Studio (NO PASSIVE TICKER!) */}
        <section className="mb-24 scroll-mt-20" id="tools-technologies">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
                <Sparkles size={14} className="text-brand-light" />
                <span>Industry Stack &amp; AI Suites</span>
              </div>
              <div className="flex flex-col items-center mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                  Digital Marketing Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Hands-on digital marketing training on industry-leading platforms and next-gen AI tools. Work on live campaigns with real ad budgets, authentic datasets, and real-time analytics.
              </p>
            </div>

            {/* 4-Domain Agency Workflow Selector (Innovative Interactive Dock) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
              {toolWorkflows.map((wf, idx) => {
                const isActive = activeToolWorkflow === wf.id;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setActiveToolWorkflow(wf.id)}
                    className={`p-3 sm:p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                      isActive
                        ? 'bg-brand text-white border-brand shadow-md scale-[1.01]'
                        : 'bg-white hover:bg-slate-50 text-gray-800 border-slate-200/90 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                        isActive ? 'bg-white/20 text-indigo-100' : 'bg-indigo-50 text-brand'
                      }`}>
                        0{idx + 1}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-indigo-200' : 'text-gray-400'
                      }`}>
                        {wf.badge}
                      </span>
                    </div>
                    <div className={`text-xs sm:text-sm font-extrabold leading-snug ${
                      isActive ? 'text-white' : 'text-gray-900'
                    }`}>
                      {wf.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 2-Column Command Studio: Tools Matrix (Left) + Live Execution Cockpit (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
              
              {/* Left Column (5 cols): Active Connected Tool Stack Matrix */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-brand">
                        Active Tool Stack
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                        {currentWorkflow.tools.length} Production Platforms
                      </h3>
                    </div>
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <CheckCircle2 size={11} className="text-emerald-600" />
                      Live Accounts
                    </span>
                  </div>

                  {/* List of Connected Tools with Logos */}
                  <div className="space-y-2.5">
                    {currentWorkflow.tools.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-slate-50/80 hover:bg-indigo-50/40 border border-slate-100 hover:border-indigo-200/80 transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center p-1.5 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                            {renderBrandLogo(t.id, "w-5 h-5")}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors truncate">
                              {t.name}
                            </div>
                            <div className="text-[11px] text-gray-500 font-medium truncate">
                              {t.role}
                            </div>
                          </div>
                        </div>
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-gray-700 shrink-0 ml-2">
                          Live Lab
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] text-gray-500 font-semibold flex items-center justify-between">
                  <span>Taught from basics to agency mastery</span>
                  <span className="text-brand font-bold">100% Practical</span>
                </div>
              </div>

              {/* Right Column (7 cols): Live Agency Sandbox Cockpit (Dark Navy #262262) */}
              <div className="lg:col-span-7 bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Cockpit Terminal Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-indigo-300/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10 ml-1">
                        Live Production Sandbox
                      </span>
                    </div>

                    {/* Performance Metric Pill (ZERO YELLOW!) */}
                    <div className="bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-xl text-right">
                      <div className="text-base sm:text-lg font-black text-emerald-300 leading-tight">
                        {currentWorkflow.stats.metric}
                      </div>
                      <div className="text-[9px] font-bold text-emerald-200 uppercase">
                        {currentWorkflow.stats.label}
                      </div>
                    </div>
                  </div>

                  {/* Domain Mission Tagline */}
                  <h3 className="text-base sm:text-lg font-extrabold text-white mb-4 leading-snug">
                    "{currentWorkflow.tagline}"
                  </h3>

                  {/* Concrete Agency Deliverables */}
                  <div className="space-y-2.5 mb-6">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                      What You Execute in Real Client Accounts:
                    </div>
                    {currentWorkflow.practicalDeliverables.map((item, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-white/10 border border-white/10 text-xs text-slate-100 font-medium leading-relaxed"
                      >
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upsera Practical Guarantee Footer */}
                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-[11px] text-slate-300 font-medium text-center sm:text-left">
                    <span className="text-indigo-300 font-bold">Upsera Guarantee: </span>
                    No mockups. Live ad budget &amp; direct analytics properties access.
                  </div>
                  <a
                    href="#enquire-now"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-brand font-black text-xs transition-all shadow-md text-center shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Enroll For Tool Training</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>

            </div>

            {/* Practical Advantage Proof Strip (3 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center shrink-0">
                  <Laptop size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Real Ad Account Access</div>
                  <div className="text-[11px] text-gray-500">Execute on live budgets, not dummy simulator screenshots.</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Global Certification Prep</div>
                  <div className="text-[11px] text-gray-500">Google Ads, Meta Certified Associate &amp; HubSpot alignment.</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center shrink-0">
                  <Zap size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">AI-First Speed Advantage</div>
                  <div className="text-[11px] text-gray-500">Accelerate research, copywriting &amp; funnels with generative AI.</div>
                </div>
              </div>
            </div>

            {/* Expandable Full 19-Tool Catalog Drawer */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowAllToolsGrid(!showAllToolsGrid)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-brand text-xs font-black shadow-2xs cursor-pointer transition-all"
              >
                <span>{showAllToolsGrid ? 'Hide Full 19-Tool Master List' : 'View Complete 19-Tool Stack (All Platforms & AI)'}</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${showAllToolsGrid ? 'rotate-180' : ''}`} />
              </button>

              {showAllToolsGrid && (
                <div className="mt-6 p-6 rounded-3xl bg-slate-50 border border-slate-200/90 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-left">
                  {allTools.map((tool) => (
                    <div
                      key={tool.id}
                      className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center gap-2.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-1 shrink-0">
                        {renderBrandLogo(tool.id, "w-5 h-5")}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-gray-900 truncate">{tool.name}</div>
                        <div className="text-[10px] text-gray-500 font-medium truncate">{tool.tag}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </section>

        {/* Section 12: NEW - Students Reviews (Pages 13 & 14) */}
        {/* Redesigned: Interactive Alumni Testimonial Studio (NO REPETITIVE BOXES, ZERO YELLOW STARS!) */}
        <section className="mb-24 scroll-mt-20" id="student-reviews">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              
              {/* Left Column (5 cols): Trust Scorecard & Regional Alumni Stats */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-black tracking-widest uppercase mb-4">
                    <ThumbsUp size={13} className="text-indigo-300" />
                    <span>Verified Alumni Stories</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2 leading-tight">
                    Students Review
                  </h2>
                  <div className="w-20 h-1 bg-indigo-400 rounded-full mb-4" />

                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium mb-6">
                    Read authentic reviews from learners across Coimbatore, Tirupur, Pollachi, and Thanjavur who transformed their skills at Upsera Academy.
                  </p>

                  {/* Rating Scorecard Banner (ZERO YELLOW STARS) */}
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl sm:text-4xl font-black text-white">4.9<span className="text-lg text-indigo-300 font-bold">/5</span></div>
                        <div className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider mt-0.5">
                          250+ Verified Ratings
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex text-emerald-400 gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-[10px] font-extrabold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-400/30">
                          100% Practical Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Regional Geographic Footprint */}
                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                      Regional Learner Base
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["Coimbatore", "Tirupur", "Pollachi", "Thanjavur"].map((city) => (
                        <span key={city} className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 text-white">
                          <MapPin size={10} className="text-indigo-300" />
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Cycle Navigation Controls */}
                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-200">
                    Alum {activeReviewIndex + 1} of {studentReviews.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveReviewIndex((prev) => (prev === 0 ? studentReviews.length - 1 : prev - 1))}
                      className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      title="Previous Review"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveReviewIndex((prev) => (prev === studentReviews.length - 1 ? 0 : prev + 1))}
                      className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      title="Next Review"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column (7 cols): Interactive Alumni Spotlight & Student Deck */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                
                {/* Active Featured Review Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between flex-1 relative overflow-hidden">
                  <div className="absolute top-4 right-6 text-indigo-100 pointer-events-none">
                    <Quote size={80} className="opacity-40" />
                  </div>

                  <div className="relative z-10">
                    {/* Header: Stars & Verified Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                      <div className="flex text-emerald-500 gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={17} fill="currentColor" />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 rounded-md">
                          {studentReviews[activeReviewIndex].tag}
                        </span>
                        <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-md flex items-center gap-1">
                          <CheckCircle2 size={11} className="text-emerald-600" />
                          Verified Alum
                        </span>
                      </div>
                    </div>

                    {/* Key Takeaway Highlight Pill */}
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 mb-4 text-xs font-semibold text-gray-700 leading-relaxed">
                      <span className="font-extrabold text-brand">Core Experience: </span>
                      {studentReviews[activeReviewIndex].keyTakeaway}
                    </div>

                    {/* Full Review Text */}
                    <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed mb-6 italic">
                      "{studentReviews[activeReviewIndex].review}"
                    </p>
                  </div>

                  {/* Student Signature Footer */}
                  <div className="relative z-10 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand to-indigo-600 text-white font-black text-base flex items-center justify-center shadow-xs">
                        {studentReviews[activeReviewIndex].name[0]}
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                          {studentReviews[activeReviewIndex].name}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
                          <MapPin size={12} className="text-brand" />
                          <span>{studentReviews[activeReviewIndex].location}, Tamil Nadu</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href="#enquire-now"
                      className="inline-flex items-center gap-1.5 text-xs font-black text-brand hover:text-indigo-600 transition-colors"
                    >
                      <span>Join Next Batch</span>
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </div>

                {/* Bottom Student Selector Strip (5 Clickable Mini-Cards) */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
                  {studentReviews.map((student, idx) => {
                    const isSelected = activeReviewIndex === idx;
                    return (
                      <button
                        key={student.name}
                        type="button"
                        onClick={() => setActiveReviewIndex(idx)}
                        className={`p-2.5 sm:p-3 rounded-2xl text-left transition-all cursor-pointer border flex flex-col justify-between ${
                          isSelected
                            ? 'bg-brand text-white border-brand shadow-sm -translate-y-0.5'
                            : 'bg-white hover:bg-slate-50 border-slate-200/90 text-gray-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-indigo-50 text-brand'
                          }`}>
                            {student.name[0]}
                          </span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-white/20 text-indigo-100' : 'bg-slate-100 text-gray-500'
                          }`}>
                            {student.location}
                          </span>
                        </div>
                        <div className={`text-xs font-extrabold truncate ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                          {student.name}
                        </div>
                        <div className={`text-[10px] font-medium truncate mt-0.5 ${isSelected ? 'text-indigo-200' : 'text-gray-400'}`}>
                          {student.tag}
                        </div>
                      </button>
                    );
                  })}
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Section 13: Upsera Digital Marketing Course Highlights (Pages 15 & 16) */}
        {/* Redesigned: Creative Asymmetrical Agency Bento Studio (NO REPETITIVE 6-BOX GRID!) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-10 px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Core Program Pillars</span>
            </div>
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Upsera Digital Marketing Course training in coimbatore - Highlights
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              Engineered with practical assignments, industry mentorship, and real internship experience.
            </p>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            
            {/* Tier 1: Asymmetrical Spotlight Row (7 cols + 5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Highlight 01 (7 cols): Learn Through Live Assignments */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group hover:border-brand/40">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-brand font-black text-sm flex items-center justify-center shadow-2xs group-hover:bg-brand group-hover:text-white transition-colors">
                        01
                      </span>
                      <span className="text-[11px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50/70 px-2.5 py-1 rounded-md">
                        Live Practical Lab
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 text-brand flex items-center justify-center">
                      <Laptop size={20} />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-3">
                    Learn Through Live Assignments
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-6">
                    Do practical assignments and live projects in order to learn about SEO, social media marketing campaigns, Google ads, and other digital marketing activities.
                  </p>
                </div>

                {/* Live Campaign Pill Dock */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                    Hands-On Live Project Frameworks
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-gray-700">
                      <CheckCircle2 size={13} className="text-emerald-600" />
                      Google Ads Real Budgets
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-gray-700">
                      <CheckCircle2 size={13} className="text-emerald-600" />
                      Meta ROAS Optimization
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-gray-700">
                      <CheckCircle2 size={13} className="text-emerald-600" />
                      Live Technical SEO Audits
                    </span>
                  </div>
                </div>
              </div>

              {/* Highlight 03 (5 cols): AI Enabled Marketing Skills (High-Contrast Brand Card) */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-indigo-200 font-black text-sm flex items-center justify-center">
                        03
                      </span>
                      <span className="text-[11px] font-black uppercase tracking-wider text-indigo-200 bg-white/10 px-2.5 py-1 rounded-md border border-white/10">
                        Next-Gen Edge
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 text-indigo-300 flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3">
                    AI Enabled Marketing Skills
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium mb-6">
                    Learn about the latest AI technologies that can be used for content generation, marketing improvement, data analysis, and other daily marketing tasks.
                  </p>
                </div>

                {/* AI Stack Micro-Pills */}
                <div className="relative z-10 pt-4 border-t border-white/10">
                  <div className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider mb-2.5">
                    Integrated AI Toolchain
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["ChatGPT-4o", "Claude 3.5", "Gemini Pro", "Perplexity", "Midjourney"].map((aiTool) => (
                      <span key={aiTool} className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 text-white">
                        {aiTool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Tier 2: Precision Trio Row (4 cols + 4 cols + 4 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              
              {/* Highlight 02: Do Digital Marketing Training */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-brand/40">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-brand font-black text-xs flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                      02
                    </span>
                    <BookOpen size={20} className="text-brand shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-2">
                    Do Digital Marketing Training
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                    Learn about SEO, AEO, GEO, PPC, email marketing, content marketing, social media marketing, web analytics, and other important marketing skills.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-gray-700">SEO / AEO / GEO</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-gray-700">PPC Ads</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-gray-700">Web Analytics</span>
                </div>
              </div>

              {/* Highlight 04: Guidance of Experts */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-brand/40">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-brand font-black text-xs flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                      04
                    </span>
                    <Users size={20} className="text-brand shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-2">
                    Guidance of Experts
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                    Get expert guidance from trainers, participate in interactive classes, clear your doubts while building your digital marketing skills.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-brand">1-on-1 Mentorship</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-brand">Doubt Resolution</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-brand">Interactive Labs</span>
                </div>
              </div>

              {/* Highlight 06: Career & Portfolio Building */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-brand/40">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-brand font-black text-xs flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                      06
                    </span>
                    <Rocket size={20} className="text-brand shrink-0" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-2">
                    Career &amp; Portfolio Building
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium mb-4">
                    Develop practical projects, build your professional portfolio, improve interviewing skills &amp; get placement help for your future career prospects.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">Verified Portfolio</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">Placement Drives</span>
                </div>
              </div>

            </div>

            {/* Tier 3: Signature Full-Width Runway (12 cols) - Highlight 05 */}
            <div className="bg-gradient-to-r from-slate-900 via-[#1f1b4f] to-[#262262] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-900/40 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Left side: Highlight 05 Core info */}
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-indigo-200 font-black text-xs flex items-center justify-center">
                      05
                    </span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-indigo-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                      Signature Upsera Model
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Internship + Industry Experience
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    Finish one month of structured training followed by two months of internship in order to put your learning into practice.
                  </p>
                </div>

                {/* Right side: 1 Month + 2 Months Visual Flightpath */}
                <div className="lg:col-span-6 flex flex-col sm:flex-row items-center gap-3">
                  {/* Phase 1 Box */}
                  <div className="w-full sm:w-1/2 bg-white/10 rounded-2xl p-4 border border-white/10">
                    <div className="text-[10px] font-black uppercase tracking-wider text-indigo-300 mb-1">
                      Phase 1 (30 Days)
                    </div>
                    <div className="text-sm font-extrabold text-white mb-1">
                      Structured Training
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium">
                      Core theory, agency frameworks &amp; AI tool mastery.
                    </div>
                  </div>

                  {/* Connecting Arrow */}
                  <div className="hidden sm:flex text-indigo-300">
                    <ArrowRight size={20} />
                  </div>

                  {/* Phase 2 Box */}
                  <div className="w-full sm:w-1/2 bg-emerald-500/10 rounded-2xl p-4 border border-emerald-400/30">
                    <div className="text-[10px] font-black uppercase tracking-wider text-emerald-300 mb-1">
                      Phase 2 (60 Days)
                    </div>
                    <div className="text-sm font-extrabold text-white mb-1">
                      Real Agency Internship
                    </div>
                    <div className="text-[11px] text-slate-200 font-medium">
                      Live client ad accounts &amp; verified experience letter.
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Section 14: Placement Support & Career Guidance (Pages 16 & 17) */}
        {/* Redesigned 2-Column Split: Placement Launchpad (NO REPETITIVE BOX CARDS!) */}
        <section className="mb-24 scroll-mt-20" id="placement-support">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              
              {/* Left Column (5 cols): Overview, Mission & Placement Proof Stats */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-black tracking-widest uppercase mb-4">
                    <Sparkles size={13} className="text-indigo-300" />
                    <span>Recruitment Accelerator</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2 leading-tight">
                    Placement Support &amp; Career Guidance
                  </h2>
                  <div className="w-20 h-1 bg-indigo-400 rounded-full mb-4" />

                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium mb-6">
                    After successfully completing the digital marketing classes in coimbatore at Upsera Academy, we support the students in preparing themselves for the career opportunities available to them through placement assistance, interview preparation, and guidance. Our aim is to guide the learners in taking that all important step towards their profession.
                  </p>

                  {/* 3 Proof Stats Badges */}
                  <div className="grid grid-cols-3 gap-2.5 mb-6 text-center">
                    <div className="bg-white/10 rounded-2xl p-3 border border-white/10">
                      <div className="text-xl sm:text-2xl font-black text-white">120+</div>
                      <div className="text-[10px] font-bold text-indigo-200 uppercase mt-0.5">Agencies</div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-3 border border-white/10">
                      <div className="text-xl sm:text-2xl font-black text-white">100%</div>
                      <div className="text-[10px] font-bold text-indigo-200 uppercase mt-0.5">Drives</div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-3 border border-white/10">
                      <div className="text-xl sm:text-2xl font-black text-white">95%+</div>
                      <div className="text-[10px] font-bold text-indigo-200 uppercase mt-0.5">ATS Pass</div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10">
                  <a
                    href="#enquire-now"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-indigo-50 text-brand font-black text-xs sm:text-sm transition-all shadow-md cursor-pointer text-center"
                  >
                    <span>Connect with Placement Cell</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>

              {/* Right Column (7 cols): Connected 6-Stage Career Stepper Flightpath */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <span className="text-xs font-black uppercase tracking-wider text-brand">
                    6-Stage Career Progression Pathway
                  </span>
                  <span className="text-[11px] font-bold text-gray-400 bg-slate-100 px-2.5 py-0.5 rounded-md">
                    Step 01 to 06
                  </span>
                </div>

                {/* Continuous Vertical Flightpath with Connecting Track */}
                <div className="relative pl-7 sm:pl-8 space-y-4">
                  {/* The vertical connecting track line */}
                  <div className="absolute left-[13px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-brand via-indigo-400 to-indigo-200" />

                  {placementSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={idx} className="relative flex items-start gap-3 group">
                        {/* Node marker on the line */}
                        <div className="absolute -left-[27px] sm:-left-[31px] top-0.5 w-7 h-7 rounded-full bg-white border-2 border-brand text-brand font-black text-[11px] flex items-center justify-center shadow-xs group-hover:bg-brand group-hover:text-white transition-colors duration-200 shrink-0">
                          {step.step}
                        </div>

                        {/* Step Details Row */}
                        <div className="min-w-0 flex-1 bg-slate-50/70 hover:bg-indigo-50/40 p-3 sm:p-3.5 rounded-2xl border border-slate-100 hover:border-indigo-200/70 transition-all duration-200">
                          <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                            <div className="flex items-center gap-2">
                              <StepIcon size={16} className="text-brand shrink-0" />
                              <h3 className="text-xs sm:text-sm font-extrabold text-gray-900 group-hover:text-brand transition-colors">
                                {step.title}
                              </h3>
                            </div>
                            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                              <CheckCircle2 size={11} className="text-emerald-600 shrink-0" />
                              <span>{step.milestone}</span>
                            </span>
                          </div>
                          <p className="text-[11.5px] text-gray-500 font-medium leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 15: Who Can Join This Course? (Page 16 of Client Syllabus) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Target Audience</span>
            </div>
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Who Can Join This digital marketing training in coimbatore ?
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              The best Digital Marketing Course in Coimbatore at Upsera Academy is designed for anyone who wants to develop practical marketing skills and explore career opportunities in the digital industry.
            </p>
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
              {whoCanJoinList.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/40 transition-all duration-200 flex items-start gap-4 group hover:-translate-y-0.5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 text-brand flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors duration-200 shadow-2xs mt-0.5">
                      <ItemIcon size={22} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-black text-indigo-400 bg-indigo-50 px-2 py-0.5 rounded">
                          {item.num}
                        </span>
                        <h3 className="text-base font-extrabold text-gray-900 group-hover:text-brand transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 16: Certification (Pages 18 & 19) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-[#1b1747] text-white rounded-[36px] p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-black uppercase tracking-widest text-indigo-300 bg-white/10 px-3.5 py-1 rounded-full inline-block mb-2">
                  OFFICIAL ACCREDITATION
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                  CERTIFICATION
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and digital marketing skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and also prove your capability in dealing with practical marketing situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to get into the digital marketing industry.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-3 text-xs font-bold text-indigo-200">
                  <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-indigo-400" /> ISO 9001:2015 Stamp</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-indigo-400" /> Verifiable QR Code</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-indigo-400" /> Lifetime Validity</span>
                </div>
              </div>

              {/* Certificate Mockup Visual */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[380px] bg-white text-slate-800 rounded-2xl p-6 shadow-2xl border-4 border-indigo-200/80 relative overflow-hidden">
                  <div className="text-center border-b border-slate-200 pb-3 mb-3">
                    <img src="/logo.png" alt="Upsera Logo" className="h-7 mx-auto mb-1" />
                    <div className="text-[10px] font-black tracking-widest uppercase text-brand">Certificate of Excellence</div>
                    <div className="text-[8.5px] text-gray-500 font-semibold">This certifies that the candidate has successfully mastered</div>
                  </div>

                  <div className="text-center my-3">
                    <div className="text-sm font-black text-gray-900">AI Digital Marketing & Growth Strategy</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering SEO, AEO, GEO, SMM, SEM, PPC & GA4 Analytics</div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-[9px] text-gray-500">
                    <div className="flex flex-col items-center">
                      <img src={signImg} alt="Signature" className="h-6 object-contain mix-blend-multiply" />
                      <span className="font-bold text-gray-800">Academic Director</span>
                    </div>
                    <img src={sealImg} alt="Seal" className="w-10 h-10 object-contain drop-shadow-sm" />
                    <div className="text-right">
                      <div className="font-bold text-gray-800">Upsera Academy</div>
                      <div className="text-[8px]">Coimbatore, Tamil Nadu</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 17: How to Get Started at Upsera Academy (Pages 20 & 21) - Connected Roadmap with Icons */}
        <section className="mb-24 relative">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Sparkles size={14} className="text-brand-light" />
              <span>Simple 4-Step Journey</span>
            </div>
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                How to Get Started at Upsera Academy
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              From your very first enquiry to working on live client ad campaigns — here is your streamlined 4-step roadmap to enroll:
            </p>
          </div>

          {/* Connected Pathway Container */}
          <div className="relative max-w-7xl mx-auto">
            
            {/* Desktop Connecting Flow Line running behind cards */}
            <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-brand/20 via-brand to-brand/20 z-0" />

            {/* 4 Connected Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {gettingStartedSteps.map((st, idx) => {
                const IconComponent = st.icon;
                return (
                  <div 
                    key={idx} 
                    className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs hover:border-brand/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-2 relative overflow-hidden"
                  >
                    {/* Top gradient accent glow on hover */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div>
                      {/* Top Node Row: Step Number Badge + Floating Icon */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-50/70 border border-indigo-100/80 group-hover:bg-brand group-hover:border-brand text-brand group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                          <IconComponent size={24} className="transition-transform group-hover:scale-110" />
                        </div>
                        <span className="text-[11px] font-black tracking-widest text-slate-500 group-hover:text-brand bg-slate-100/90 group-hover:bg-indigo-50 px-3 py-1 rounded-full uppercase transition-colors">
                          Step {st.step}
                        </span>
                      </div>

                      {/* Subtitle tag */}
                      <span className="text-[11px] font-bold text-brand-light uppercase tracking-wider mb-1 block">
                        {st.subtitle}
                      </span>

                      {/* Main Title */}
                      <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-brand transition-colors mb-2.5">
                        {st.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed font-medium mb-5">
                        {st.desc}
                      </p>

                      {/* Deliverable Micro-Pills */}
                      <div className="space-y-1.5 mb-6 pt-3 border-t border-slate-100">
                        {st.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <CheckCircle2 size={13} className="text-brand shrink-0" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Pill */}
                    <a
                      href={st.link || "#enquire-now"}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-brand text-slate-700 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 border border-slate-200/80 hover:border-brand shadow-2xs group-hover:shadow-sm"
                    >
                      <span>{st.cta}</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Bottom Streamlined Quick Banner */}
            <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-slate-50 via-indigo-50/40 to-slate-50 border border-indigo-100/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900">Need personalized guidance before registering?</h4>
                  <p className="text-xs text-gray-600 font-medium">Our admission counselors can explain course timings, syllabus & fee installment plans in a 10-minute call.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#enquire-now"
                  className="px-4 py-2 rounded-xl bg-brand hover:bg-brand-light text-white font-bold text-xs shadow-xs transition"
                >
                  Start Fast-Track Enquiry
                </a>
                <a
                  href="tel:+919042012345"
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition flex items-center gap-1.5"
                >
                  <Phone size={13} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Section 18: All 16 Updated FAQs (Pages 21-25) - Kraftshala Inspired Clean Architecture */}
        <section className="mb-24 scroll-mt-20" id="faqs">
          {/* Section Header: Pure Kraftshala style with title and brushstroke underline */}
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                FAQs
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Frequently Asked Questions regarding Digital Marketing Course in Coimbatore at Upsera Academy.
            </p>
          </div>

          {/* Kraftshala 2-Column Architecture: Left Vertical Sidebar + Right Clean Accordion */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-start">
              
              {/* Left Column: Vertical Category Sidebar */}
              <div className="w-full md:w-56 lg:w-64 shrink-0">
                {/* Mobile view: horizontal scrollable category tabs */}
                <div className="flex md:hidden overflow-x-auto no-scrollbar gap-2 pb-2 mb-4 border-b border-slate-200">
                  {faqCategories.map(cat => {
                    const isActive = activeFaqCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveFaqCategory(cat.id);
                          setOpenFaqAccordion(null);
                        }}
                        className={`px-4 py-2 text-xs font-bold whitespace-nowrap rounded-lg transition-all cursor-pointer ${
                          isActive
                            ? 'bg-white text-brand border-l-4 border-brand shadow-sm font-bold'
                            : 'bg-slate-100 text-gray-600 hover:text-brand'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Desktop view: Kraftshala vertical category sidebar */}
                <div className="hidden md:flex flex-col w-full">
                  {faqCategories.map(cat => {
                    const isActive = activeFaqCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveFaqCategory(cat.id);
                          setOpenFaqAccordion(null);
                        }}
                        className={`w-full text-left py-3.5 px-6 text-sm sm:text-base transition-all cursor-pointer ${
                          isActive
                            ? 'bg-white font-bold text-brand shadow-md rounded-r-md border-l-4 border-brand pl-5'
                            : 'text-gray-700 hover:text-brand font-medium border-b border-gray-200/70 border-l-4 border-transparent pl-5 hover:bg-slate-50/60'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Questions Accordion with Clean Hairline Dividers */}
              <div className="flex-1 min-w-0 w-full">
                <div className="divide-y divide-slate-200">
                  {filteredFaqs.length === 0 ? (
                    <div className="py-10 text-center text-gray-500 text-sm">
                      No questions found in this category.
                    </div>
                  ) : (
                    filteredFaqs.map((faq, idx) => {
                      const isOpen = openFaqAccordion === idx;
                      const cleanQuestion = faq.q.replace(/^\d+\.\s*/, '');
                      return (
                        <div key={faq.id || idx} className="py-4.5 sm:py-5 transition-colors">
                          <button
                            onClick={() => toggleFaqAccordion(idx)}
                            className="w-full flex items-start justify-between text-left cursor-pointer group gap-4"
                          >
                            <span
                              className={`text-sm sm:text-[15px] md:text-base leading-snug transition-colors duration-200 ${
                                isOpen 
                                  ? 'text-brand font-extrabold' 
                                  : 'text-gray-800 font-medium group-hover:text-brand'
                              }`}
                            >
                              {cleanQuestion}
                            </span>
                            {/* Solid Triangle Arrow (▶ rotates to ▼ in brand color) */}
                            <span
                              className={`w-6 h-6 flex items-center justify-center shrink-0 transition-transform duration-300 mt-0.5 ${
                                isOpen 
                                  ? 'text-brand rotate-90' 
                                  : 'text-slate-400 group-hover:text-brand'
                              }`}
                            >
                              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          </button>

                          <div
                            className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                            style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                          >
                            <div className="overflow-hidden">
                              <p className="pt-3 pb-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                                {faq.a}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Still Have Questions Support Banner */}
            <div className="mt-12 py-3.5 px-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700 font-medium text-center sm:text-left">
                <HelpCircle size={16} className="text-brand shrink-0" />
                <span>Have more specific questions regarding syllabus, timings or fee installments?</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#enquire-now"
                  className="px-3.5 py-1.5 rounded-lg bg-brand hover:bg-brand-light text-white font-bold transition-all shadow-2xs"
                >
                  Ask Admissions Team &rarr;
                </a>
                <a
                  href="tel:+919042012345"
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-bold border border-slate-200 transition-all flex items-center gap-1"
                >
                  <Phone size={12} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 19: Enrollment Application Form (Enquire Now) */}
        <section 
          id="enquire-now" 
          className="max-w-4xl mx-auto bg-gradient-to-b from-[#1b1747] to-[#0f0d2c] rounded-[36px] p-6 sm:p-10 md:p-14 shadow-2xl border border-slate-700/60 relative overflow-hidden text-white"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-black uppercase tracking-widest text-indigo-300 bg-white/10 px-3.5 py-1 rounded-full inline-block mb-3">
              RESERVE YOUR SEAT
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
              Enquire For Digital Marketing Course
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-medium">
              Submit your details and our senior mentor will connect within 24 hours with syllabus, batch timings, and fee structure.
            </p>
          </div>

          <form onSubmit={handleEnrollSubmit} className="max-w-xl mx-auto flex flex-col gap-4">
            <input 
              type="text" 
              name="name" 
              required 
              placeholder="Full Name" 
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3.5 px-5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white/15 transition"
            />
            <input 
              type="email" 
              name="email" 
              required 
              placeholder="Email Address" 
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3.5 px-5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white/15 transition"
            />
            <input 
              type="tel" 
              name="phone" 
              required 
              placeholder="Phone Number (e.g. +91 93605 14241)" 
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3.5 px-5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white/15 transition"
            />
            <select 
              name="learning_mode"
              className="w-full bg-slate-900 border border-white/20 rounded-xl py-3.5 px-5 text-sm text-white focus:outline-none focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="Offline Classroom (Coimbatore Lab)">Preferred Mode: Offline Classroom (Coimbatore Lab)</option>
              <option value="Online Live Interactive">Preferred Mode: Online Live Interactive</option>
            </select>
            <input 
              type="text" 
              name="qualification" 
              required 
              placeholder="Current Role / College Qualification" 
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3.5 px-5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white/15 transition"
            />

            <button
              type="submit"
              disabled={formStatus !== 'idle'}
              className="w-full mt-2 bg-gradient-to-r from-brand via-brand-light to-indigo-600 hover:from-brand-light hover:to-brand text-white font-black py-4 px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              {formStatus === 'idle' && (
                <>
                  <span>Submit Digital Marketing Enquiry</span>
                  <ArrowRight size={18} />
                </>
              )}
              {formStatus === 'submitting' && <span>Submitting Enquiry...</span>}
              {formStatus === 'success' && <span>Enquiry Received! We will call within 24h</span>}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-6 text-[11px] text-slate-400 font-semibold flex-wrap">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-indigo-400" /> 100% Confidential</span>
            <span className="flex items-center gap-1.5"><Clock size={14} className="text-indigo-400" /> Fast Response</span>
            <span className="flex items-center gap-1.5"><Sparkles size={14} className="text-indigo-400" /> Free Counseling</span>
          </div>
        </section>

      </main>

      <Footer />

      {/* Floating 1 To 1 Call Button */}
      <a
        href="tel:+919360514241"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 py-3 px-6 rounded-xl shadow-[0_10px_25px_rgba(220,38,38,0.4)] hover:shadow-[0_15px_30px_rgba(220,38,38,0.5)] transition-all duration-300 hover:scale-105"
        title="Call us: +91 93605 14241"
      >
        <Phone size={18} />
        <span className="font-bold text-sm">Get 1 to 1 Call</span>
      </a>
    </div>
  );
}

export default DigitalMarketingCourse;
