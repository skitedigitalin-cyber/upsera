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
  CheckCircle2,
  Clock,
  Layers,
  Phone,
  Laptop,
  Calendar,
  Star,
  BookOpen,
  GraduationCap,
  Building2,
  Compass,
  Zap,
  Check,
  HelpCircle,
  Globe,
  Share2,
  MapPin,
  Mic,
  PenTool,
  Palette,
  UserCheck,
  TrendingUp,
  ShieldCheck,
  Rocket,
  Eye,
  MessageSquare,
  ExternalLink,
  Megaphone,
  FileText,
  Target,
  Video
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import personalBrandingHeroImg from '../assets/personal-branding-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function PersonalBrandingCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');
  const [activeStrategyIdx, setActiveStrategyIdx] = useState(0);
  const [activePersonaId, setActivePersonaId] = useState('founder');
  const [activeCareerFilter, setActiveCareerFilter] = useState('all');

  useEffect(() => {
    document.title = "Personal Branding Course in Coimbatore";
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
    formData.append("course", "Personal Branding Strategy Course in Coimbatore");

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

  // 4 Student Placement Success Stories (Matching Digital Marketing Dummy Layout)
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

  // 8 Types of Personal Branding Strategies (PDF Pages 3-4)
  const strategyTypes = [
    {
      num: "01",
      title: "Social Media Personal Branding",
      shortTitle: "Social Media Branding",
      icon: Share2,
      platforms: ["LinkedIn", "Instagram", "Facebook"],
      playbook: "Craft optimized profiles, consistent posting rhythms, and vertical Reels hooks that build loyal audiences every week.",
      desc: "Build your professional identity through platforms like Instagram, Facebook, and LinkedIn."
    },
    {
      num: "02",
      title: "Content Personal Branding",
      shortTitle: "Content Branding",
      icon: PenTool,
      platforms: ["Blogs", "Articles", "Short Video"],
      playbook: "Turn everyday industry learnings into value-packed carousels, long-form articles, and narrative posts that educate your niche.",
      desc: "Share valuable content through blogs, videos, articles, and social media posts to showcase your knowledge."
    },
    {
      num: "03",
      title: "Visual Personal Branding",
      shortTitle: "Visual Identity",
      icon: Palette,
      platforms: ["Canva", "Adobe Express", "Brand Kit"],
      playbook: "Establish an unmistakable color system, typography hierarchy, signature logo mark, and studio portrait look across every touchpoint.",
      desc: "Create a consistent brand identity using colours, fonts, photographs, logos, and design elements."
    },
    {
      num: "04",
      title: "Professional Personal Branding",
      shortTitle: "Professional Authority",
      icon: Briefcase,
      platforms: ["LinkedIn Featured", "Resume", "About.me"],
      playbook: "Position credentials, project case studies, certifications, and quantifiable achievements for instant recruiter and client credibility.",
      desc: "Highlight your skills, qualifications, achievements, and work experience to build a strong professional image."
    },
    {
      num: "05",
      title: "Thought Leadership Branding",
      shortTitle: "Thought Leadership",
      icon: Megaphone,
      platforms: ["X (Twitter)", "LinkedIn Pulse", "Podcasts"],
      playbook: "Publish bold industry viewpoints, trend breakdowns, and original frameworks to become the go-to voice in your sector.",
      desc: "Share industry knowledge, opinions, and useful insights to become a trusted voice in your field."
    },
    {
      num: "06",
      title: "Networking Personal Branding",
      shortTitle: "Strategic Networking",
      icon: Users,
      platforms: ["Communities", "Events", "DM Outreach"],
      playbook: "Build genuine relationships with founders, hiring managers, and peers through thoughtful commenting and warm outreach scripts.",
      desc: "Build professional relationships through networking events, online communities, and industry connections."
    },
    {
      num: "07",
      title: "Personal Storytelling",
      shortTitle: "Brand Storytelling",
      icon: Mic,
      platforms: ["Video Intro", "Story Arcs", "Carousels"],
      playbook: "Use vulnerability, pivot moments, and behind-the-scenes client wins to turn passive scrollers into deeply invested followers.",
      desc: "Share your experiences, career journey, achievements, and challenges to connect with your audience."
    },
    {
      num: "08",
      title: "Online Reputation Branding",
      shortTitle: "Online Reputation",
      icon: ShieldCheck,
      platforms: ["Google Search", "Testimonials", "SEO"],
      playbook: "Control what appears on Page 1 of Google for your name with personal brand SEO, curated client reviews, and verified press mentions.",
      desc: "Maintain a positive digital presence through reviews, professional profiles, testimonials, and online interactions."
    }
  ];

  // Live Persona Before/After Brand Positioning Simulator
  const personaBenchmarks = {
    founder: {
      label: "Founder / Business Owner",
      beforeHeadline: "Director at ABC Textiles Coimbatore",
      afterHeadline: "Helping Apparel Brands Cut Sourcing Lead Times by 35% | Sustainable Textile Exporter | Scaling South India Manufacturing",
      pillars: ["Industry Insights", "Factory Behind-the-Scenes", "Client Case Studies"],
      outcome: "Consistent inbound B2B buyer inquiries & speaking invitations"
    },
    fresher: {
      label: "Student / Fresher",
      beforeHeadline: "B.E. Computer Science Student looking for job opportunities",
      afterHeadline: "Full Stack & React Developer | Built 3 Production SaaS Apps | Documenting Daily AI Engineering & Open-Source Projects",
      pillars: ["Build-in-Public Demos", "Tech Breakdowns", "Project Case Studies"],
      outcome: "Direct interview invites from recruiters bypassing cold job portals"
    },
    freelancer: {
      label: "Freelancer / Consultant",
      beforeHeadline: "Freelance Graphic Designer & Video Editor",
      afterHeadline: "Visual Brand Strategist for D2C Skincare & Wellness Startups | Crafting Packaging & Scroll-Stopping Reels That Convert",
      pillars: ["Before/After Redesigns", "Brand Tear-Downs", "Client ROI Wins"],
      outcome: "3x higher project retainers & inbound discovery calls"
    },
    professional: {
      label: "Working Professional",
      beforeHeadline: "Senior HR Manager at XYZ Corp",
      afterHeadline: "People Operations Architect | Building High-Retention Hybrid Engineering Teams | Talent Culture & Leadership Notes",
      pillars: ["Hiring Playbooks", "Leadership Lessons", "Workplace Culture"],
      outcome: "Executive visibility, advisory roles & tier-1 leadership offers"
    }
  };

  // Career Roles aligned with Personal Branding PDF Outcomes & FAQs
  const careerRoles = [
    { title: "Personal Branding Strategist" },
    { title: "LinkedIn Profile & Growth Specialist" },
    { title: "Social Media Branding Manager" },
    { title: "Content Creation & Storytelling Specialist" },
    { title: "Visual Brand Identity Designer" },
    { title: "Online Reputation Management Specialist" },
    { title: "Freelance Personal Branding Consultant" },
    { title: "Digital Networking & Community Strategist" }
  ];

  // Outcomes of the Course (Exact 6 items from PDF Page 5)
  const courseOutcomes = [
    { num: "01", text: "Gain strong knowledge of personal branding concepts, strategies, and professional identity development." },
    { num: "02", text: "Acquire hands-on experience in LinkedIn profile optimization, social media management, and digital branding tools." },
    { num: "03", text: "Master the creation of personal brand content, professional profiles, brand messaging, and online presence." },
    { num: "04", text: "Develop effective communication, content creation, and audience engagement skills across digital platforms." },
    { num: "05", text: "Work on practical personal branding projects and build a strong professional portfolio." },
    { num: "06", text: "Develop the creative and strategic skills required to build a personal brand, grow professional visibility, and create career opportunities." }
  ];

  // Why Choose Us (Exact 7 items from PDF Page 6)
  const whyChooseUs = [
    { title: "Practical Training", metric: "70% Practical", icon: Zap, desc: "70% practical training." },
    { title: "Expert Trainers", metric: "Experts", icon: Users, desc: "Train with expert trainers." },
    { title: "Latest Curriculum", metric: "Updated", icon: Sparkles, desc: "Explore the latest personal branding techniques, digital platforms, and content creation tools." },
    { title: "Internships", metric: "Practical", icon: Briefcase, desc: "Gain practical experience." },
    { title: "Job Guidance", metric: "Career Support", icon: Compass, desc: "Receive guidance for your career." },
    { title: "Affordable Fees", metric: "Reasonable", icon: ShieldCheck, desc: "Reasonable fee structure." },
    { title: "Certifications", metric: "Certified", icon: Award, desc: "Get certified through our courses." }
  ];

  // 9 Course Modules from Syllabus (PDF Pages 7-11)
  const courseModules = [
    {
      num: "01",
      title: "Introduction to Personal Branding",
      duration: "Week 1",
      badge: "Foundations",
      topics: [
        "Introduction to Personal Branding",
        "Understanding Personal Branding Concepts",
        "Importance of Personal Branding",
        "Personal Branding vs Business Branding",
        "Understanding Personal Identity",
        "Identifying Personal Strengths and Skills",
        "Defining Personal Values and Goals",
        "Identifying Target Audience",
        "Understanding Personal Brand Positioning",
        "Personal Branding Strategies and Fundamentals"
      ]
    },
    {
      num: "02",
      title: "Personal Brand Identity & Positioning",
      duration: "Week 2",
      badge: "UVP & Voice",
      topics: [
        "Understanding Personal Brand Identity",
        "Discovering Your Unique Value Proposition (UVP)",
        "Identifying Strengths and Expertise",
        "Defining Personal Brand Goals",
        "Building a Unique Brand Personality",
        "Developing Brand Voice and Messaging",
        "Personal Brand Storytelling",
        "Creating a Professional Brand Statement",
        "Identifying Target Audience and Niche",
        "Developing a Personal Branding Strategy"
      ]
    },
    {
      num: "03",
      title: "LinkedIn Personal Branding",
      duration: "Week 3",
      badge: "B2B Authority",
      topics: [
        "Introduction to LinkedIn",
        "Creating a Professional LinkedIn Profile",
        "LinkedIn Profile Optimization",
        "Writing an Effective LinkedIn Headline",
        "Creating an Attractive About Section",
        "Professional Profile and Cover Image",
        "Showcasing Skills and Achievements",
        "Building a Professional Network",
        "LinkedIn Content Creation",
        "LinkedIn Engagement Strategies",
        "LinkedIn Personal Branding Techniques"
      ]
    },
    {
      num: "04",
      title: "Social Media Personal Branding",
      duration: "Week 4",
      badge: "Multi-Channel Growth",
      topics: [
        "Introduction to Social Media Branding",
        "Personal Branding on Instagram",
        "Facebook Personal Branding",
        "LinkedIn vs Instagram Branding",
        "Building a Consistent Social Media Identity",
        "Social Media Profile Optimization",
        "Content Planning for Social Media",
        "Creating Personal Brand Posts",
        "Instagram Reels and Story Strategies",
        "Audience Engagement Techniques",
        "Social Media Growth Strategies",
        "Managing Multiple Social Media Platforms"
      ]
    },
    {
      num: "05",
      title: "Content Creation & Personal Brand Storytelling",
      duration: "Week 5",
      badge: "Storytelling Engine",
      topics: [
        "Introduction to Content Marketing",
        "Understanding Content Types and Formats",
        "Personal Brand Content Strategy",
        "Creating Engaging Social Media Posts",
        "Writing Professional Captions",
        "Personal Brand Storytelling Techniques",
        "Blog and Article Writing",
        "Video Content Creation",
        "Personal Branding Through Reels and Shorts",
        "Content Calendar Planning",
        "Building Trust Through Valuable Content"
      ]
    },
    {
      num: "06",
      title: "Visual Branding & Creative Design",
      duration: "Week 6",
      badge: "Brand Aesthetics",
      topics: [
        "Introduction to Visual Personal Branding",
        "Understanding Brand Colours and Typography",
        "Creating a Personal Brand Colour Palette",
        "Selecting Professional Fonts",
        "Personal Logo and Signature Design",
        "Creating Professional Social Media Templates",
        "Profile and Cover Image Design",
        "Designing Personal Brand Posters",
        "Creating Business and Digital Visiting Cards",
        "Maintaining Visual Brand Consistency",
        "Introduction to Canva and Design Tools"
      ]
    },
    {
      num: "07",
      title: "Digital Marketing & Online Reputation Management",
      duration: "Week 7",
      badge: "SERP & Trust",
      topics: [
        "Introduction to Digital Marketing for Personal Branding",
        "Search Engine Visibility for Personal Brands",
        "Personal Website and Portfolio Basics",
        "Personal Brand SEO Fundamentals",
        "Online Reputation Management",
        "Google Search Presence",
        "Building Authority Through Content",
        "Managing Online Reviews and Testimonials",
        "Digital Networking Strategies",
        "Monitoring Personal Brand Performance"
      ]
    },
    {
      num: "08",
      title: "AI Tools for Personal Branding",
      duration: "Week 8",
      badge: "AI Workflows",
      topics: [
        "Introduction to AI in Personal Branding",
        "AI Tools for Content Creation",
        "Using ChatGPT for Personal Branding",
        "AI-Powered Content Writing",
        "AI Tools for Social Media Content",
        "AI Image Generation for Personal Branding",
        "AI-Assisted Video Content Creation",
        "Prompt Engineering for Personal Branding",
        "AI Tools for Content Planning",
        "Creating an AI-Powered Personal Branding Workflow"
      ]
    },
    {
      num: "09",
      title: "Personal Branding Strategy & Practical Projects",
      duration: "Weeks 9-12",
      badge: "Live Capstone",
      topics: [
        "Developing a Personal Branding Strategy",
        "Creating a Professional LinkedIn Profile",
        "Building a Personal Brand on Instagram",
        "Developing a Personal Brand Content Calendar",
        "Creating Personal Brand Social Media Posts",
        "Preparing a Personal Brand Introduction Video",
        "Creating a Personal Brand Portfolio",
        "Developing a Personal Website or Portfolio",
        "Building a Professional Networking Strategy",
        "Real-Time Personal Branding Projects",
        "Personal Brand Performance Analysis",
        "Final Personal Branding Strategy Project"
      ]
    }
  ];

  // 3 Signature Student Portfolio Deliverables
  const brandDeliverables = [
    {
      badge: "Deliverable 01 · Authority Profile",
      title: "All-Star LinkedIn & 30-Day Content Engine",
      desc: "Complete LinkedIn banner, conversion headline, story-driven About section, Featured media kit, plus a 30-day editorial content calendar scripted with AI workflows.",
      tools: ["LinkedIn", "ChatGPT", "Claude", "Buffer"],
      result: "Inbound Network & Recruiter Ready"
    },
    {
      badge: "Deliverable 02 · Visual System",
      title: "Personal Brand Style Guide & Digital Visiting Card",
      desc: "Custom signature logo mark, primary brand palette, typography pairing, reusable Instagram carousel templates, and a scannable digital visiting card + Linktree hub.",
      tools: ["Canva Magic Studio", "Adobe Express", "Linktree", "Behance"],
      result: "Consistent Multi-Platform Aesthetics"
    },
    {
      badge: "Deliverable 03 · Web & Reputation",
      title: "Personal Portfolio Site & Founder Intro Reel",
      desc: "Live personal website optimized for your name on Google Search alongside a 60-second scripted & edited Personal Brand Introduction Video.",
      tools: ["WordPress / Wix", "CapCut", "Google Search Console", "Semrush"],
      result: "Page-1 Google Visibility Asset"
    }
  ];

  // Tools & Technologies (PDF Pages 11-13) formatted for Dual-Row Marquee
  const brandingPlatformsAndDesign = [
    { name: "LinkedIn", role: "Executive Networking & Authority", badge: "PLATFORM", icon: "in" },
    { name: "Instagram & Reels", role: "Visual Storytelling & Growth", badge: "PLATFORM", icon: "📸" },
    { name: "YouTube", role: "Long-Form Video Thought Leadership", badge: "PLATFORM", icon: "▶" },
    { name: "X (Twitter) & Facebook", role: "Real-Time Opinions & Communities", badge: "PLATFORM", icon: "𝕏" },
    { name: "Canva & Magic Studio", role: "Design & Visual Branding", badge: "DESIGN", icon: "🎨" },
    { name: "Adobe Express & Firefly", role: "Design & AI Visual Assets", badge: "DESIGN", icon: "✨" },
    { name: "CapCut, InShot & Filmora", role: "Video Creation & Editing", badge: "VIDEO", icon: "🎬" },
    { name: "Canva Video & Clipchamp", role: "Video Storytelling Tools", badge: "VIDEO", icon: "▶" },
    { name: "Adobe Premiere Pro", role: "Video Editing Suite", badge: "VIDEO", icon: "Pr" },
    { name: "WordPress, Wix & Behance", role: "Portfolio & Brand Website", badge: "PORTFOLIO", icon: "🌐" },
    { name: "About.me, Linktree & Google Sites", role: "Portfolio & Networking Hubs", badge: "PORTFOLIO", icon: "🔗" }
  ];

  const brandingAiAndGrowthTools = [
    { name: "ChatGPT & Copy.ai", role: "Content Writing & AI Workflows", badge: "AI TOOL", icon: "✳" },
    { name: "Google Gemini & Claude", role: "AI Personal Branding Tools", badge: "AI TOOL", icon: "🧠" },
    { name: "Microsoft Designer & Copilot", role: "Design & AI Assistance", badge: "AI TOOL", icon: "💠" },
    { name: "Notion & Google Docs", role: "Content Writing & Planning", badge: "WRITING", icon: "📝" },
    { name: "Grammarly", role: "Content Writing & Proofreading", badge: "WRITING", icon: "✔" },
    { name: "Meta Business Suite", role: "Social Media Management", badge: "SCHEDULING", icon: "📅" },
    { name: "Buffer, Hootsuite & Later", role: "Social Media Scheduling", badge: "SCHEDULING", icon: "⏱" },
    { name: "SocialBee", role: "Social Media Scheduling", badge: "SCHEDULING", icon: "🐝" },
    { name: "Google Search Console & GA4", role: "SEO & Online Visibility", badge: "SEO & DATA", icon: "📊" },
    { name: "Semrush, Google Trends & Keyword Planner", role: "SEO & Keyword Research", badge: "SEO & DATA", icon: "🔍" }
  ];

  // Exact 5 Authentic Student Reviews (PDF Pages 14-15)
  const studentReviews = [
    {
      name: "Vani",
      location: "Coimbatore",
      review: "Upsera Academy helped me understand how to build a strong personal brand online. I learned LinkedIn profile optimization, personal brand positioning, content creation, and social media strategies. The practical training helped me present my skills professionally and improve my online presence."
    },
    {
      name: "Mohan",
      location: "Coimbatore",
      review: "The Personal Branding Strategy Course in Coimbatore helped me understand how to promote my skills and professional experience. I learned to create engaging content, improve my social media profiles, and connect with the right audience. The training gave me more confidence in presenting myself professionally."
    },
    {
      name: "Raj Kumar",
      location: "Palladam",
      review: "Upsera Academy helped me understand the fundamentals of brand development. I learned how to build brand identity, choose brand colours, create logos, and develop brand guidelines. The practical sessions helped me understand how to build a strong and consistent brand."
    },
    {
      name: "Vanaja",
      location: "Madurai",
      review: "The training helped me understand how to build a professional presence on Instagram and LinkedIn. I learned content planning, profile optimization, audience engagement, and social media branding. The practical assignments helped me apply these strategies."
    },
    {
      name: "Dharshini",
      location: "Coimbatore",
      review: "I gained useful knowledge of AI tools for personal branding and content creation. Learning how to use ChatGPT, Canva, and other digital tools helped me understand content planning and creative communication. The practical sessions made the learning process interesting."
    }
  ];

  // Course Highlights (Exact 6 items from PDF Pages 15-16)
  const courseHighlights = [
    { num: "01", title: "Practical Projects-Based Learning", desc: "Work on practical assignments and projects to develop your personal brand identity, create professional profiles, plan content, and improve your online presence." },
    { num: "02", title: "Professional Personal Branding Training Program", desc: "Learn professional personal branding techniques, including brand positioning, personal identity development, LinkedIn profile optimization, social media branding, content creation, and brand storytelling." },
    { num: "03", title: "AI-Powered Personal Branding", desc: "Explore AI-powered tools such as ChatGPT, Canva Magic Studio, and Gemini to generate content ideas, create social media posts, improve brand messaging, and plan personal branding strategies." },
    { num: "04", title: "Learn From Industry Experts", desc: "Improve your personal branding skills through expert guidance, interactive training sessions, and practical activities focused on building a professional identity." },
    { num: "05", title: "Industry Exposure & Practical Projects", desc: "Understand real-world personal branding practices through practical assignments, content planning activities, social media projects, and professional profile development." },
    { num: "06", title: "Career Advancement & Professional Visibility", desc: "Build a strong professional identity, improve your digital presence, develop networking skills, and gain the knowledge needed to promote your expertise and explore career opportunities." }
  ];

  // Placement Support & Career Guidance (PDF Page 16)
  const placementSteps = [
    { step: "01", title: "Placement Assistance", desc: "Connecting brand-ready graduates with agencies, startups, and corporate marketing & communication teams." },
    { step: "02", title: "Resume Building", desc: "Transforming your resume alongside an optimized LinkedIn portfolio that passes recruiter screening immediately." },
    { step: "03", title: "Interview Preparation", desc: "Articulating your unique value proposition, storytelling case studies, and personal brand results with poise." },
    { step: "04", title: "Career Guidance Sessions", desc: "1-on-1 mentorship mapping your niche: Corporate Specialist, LinkedIn Strategist, Freelancer, or Founder Brand." },
    { step: "05", title: "Mock Interview Sessions", desc: "Simulated portfolio walkthroughs and executive communication drills with detailed mentor feedback." },
    { step: "06", title: "Job Readiness Training", desc: "Client pitch decks, retainer proposals, professional networking etiquette, and workplace communication mastery." }
  ];

  // Who Can Join (Exact 6 items from PDF Page 17)
  const whoCanJoin = [
    { num: "01", title: "Students", desc: "Stand out before graduation with a verified LinkedIn portfolio and digital projects.", icon: GraduationCap },
    { num: "02", title: "Freshers", desc: "Showcase academic skills, certifications, and projects directly to hiring managers.", icon: Rocket },
    { num: "03", title: "Working Professionals", desc: "Position yourself as a domain thought leader for promotions and leadership roles.", icon: Briefcase },
    { num: "04", title: "Entrepreneurs", desc: "Build founder trust that attracts B2B partners, investors, and inbound clients.", icon: Building2 },
    { num: "05", title: "Freelancers", desc: "Charge premium authority rates and attract global clients organically without cold pitching.", icon: Laptop },
    { num: "06", title: "Career Changers", desc: "Reframe past experience into a compelling new professional narrative and digital identity.", icon: Compass }
  ];

  // FAQ Categories (Matching Digital Marketing Kraftshala Sidebar)
  const faqCategories = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'internship', label: 'Screening & Labs' },
    { id: 'placements', label: 'Placement' },
    { id: 'fees', label: 'Fee' }
  ];

  // Exact 16 FAQs (PDF Pages 18-21)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. What is a course in personal branding strategy?",
      a: "A course in personal branding teaches you how to build a strong online presence, professional identity and showcase your skills on different platforms."
    },
    {
      id: 2,
      categories: ["all", "eligibility"],
      q: "2. Who is a personal branding course suitable for?",
      a: "Students, fresh graduates, working professionals, entrepreneurs, freelancers, and content creators can join a personal branding course."
    },
    {
      id: 3,
      categories: ["all", "eligibility"],
      q: "3. What skills do I need to learn personal branding?",
      a: "There is no prerequisite for learning personal branding. You can begin with basic communication skills and a keen interest in digital media."
    },
    {
      id: 4,
      categories: ["all", "placements"],
      q: "4. How can building your personal brand accelerate your career?",
      a: "Personal branding enables you to showcase your expertise, network with professionals, enhance your online presence and gain opportunities for growth."
    },
    {
      id: 5,
      categories: ["all", "eligibility", "training"],
      q: "5. Can beginners learn personal branding?",
      a: "Certainly! A Personal Branding course is designed to help beginners build and grow their professional image, creating valuable connections, developing relevant content and building online profiles."
    },
    {
      id: 6,
      categories: ["all", "training", "internship"],
      q: "6. What are the reasons for learning Personal Branding strategy course in Coimbatore?",
      a: "By learning personal branding in Coimbatore, you get an excellent chance to gain practical digital skills, create professional visibility and brand yourself under the expert guidance of Upsera Academy."
    },
    {
      id: 7,
      categories: ["all", "training"],
      q: "7. What is personal branding, and why is it important?",
      a: "Personal branding is the act of presenting your personality, talents and expertise as a brand. It is useful for increasing online visibility, creating trust and opening career opportunities."
    },
    {
      id: 8,
      categories: ["all", "eligibility"],
      q: "8. Who is eligible for Personal Branding Strategy Course in Coimbatore?",
      a: "Students, college freshers, working professionals, freelancers, entrepreneurs and digital content creators can attend this course."
    },
    {
      id: 9,
      categories: ["all", "training"],
      q: "9. What can I expect to learn in a personal branding course?",
      a: "You will learn about personal branding basics, LinkedIn profile optimization, branding on other social media platforms, storytelling and content creation, online engagement and management of online reputation."
    },
    {
      id: 10,
      categories: ["all", "eligibility", "training"],
      q: "10. Can beginners learn personal branding without experience?",
      a: "Yes. For beginners, starting from the ground up by learning the fundamentals of personal branding, building a professional profile, creating content, and establishing an online presence can be a good approach."
    },
    {
      id: 11,
      categories: ["all", "placements"],
      q: "11. How can personal branding help freshers land a job?",
      a: "For freshers, personal branding aids in highlighting skills, academic projects, certifications, and achievements. It also facilitates networking with recruiters and industry experts."
    },
    {
      id: 12,
      categories: ["all", "training"],
      q: "12. Which social media platforms are useful for personal branding?",
      a: "Useful platforms include LinkedIn, Instagram, Facebook and YouTube. Which platform is suitable depends on your objectives, the audience you want to reach and the content you create."
    },
    {
      id: 13,
      categories: ["all", "eligibility", "training"],
      q: "13. Do I need to know content creation before joining this course?",
      a: "No. As part of your personal branding training, you will get to know how to make professional updates, social media posts, create informative content and make videos."
    },
    {
      id: 14,
      categories: ["all", "placements"],
      q: "14. How can personal branding help entrepreneurs and freelancers?",
      a: "It enables them to demonstrate their skills, gain client trust, find potential customers and raise their online presence."
    },
    {
      id: 15,
      categories: ["all", "training", "internship"],
      q: "15. Can AI tools help me build my personal brand?",
      a: "Indeed, ChatGPT and other AI-powered resources can assist in brainstorming content ideas, writing social media posts, enhancing profile bios, and mapping out personal branding strategies."
    },
    {
      id: 16,
      categories: ["all", "fees", "internship", "placements"],
      q: "16. Why Should I Join a Personal Branding Course In Coimbatore From Upsera Academy?",
      a: "Upsera Academy emphasises on practical learning, creating professional profiles, writing contents and career guidance that builds useful skills for personal branding through its activities."
    }
  ];

  const filteredFaqs = activeFaqCategory === 'all'
    ? faqs
    : faqs.filter(f => f.categories.includes(activeFaqCategory));

  const activeStrategy = strategyTypes[activeStrategyIdx];
  const activePersona = personaBenchmarks[activePersonaId];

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
            <Link to="/courses" className="text-brand font-bold transition" onClick={() => setIsMobileMenuOpen(false)}>Courses</Link>
            <Link to="/contact" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="h-px bg-gray-100 my-2" />
            <a
              href="#enquire-now"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-brand text-white py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md text-center"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      </div>

      {/* Header Container with Background */}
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
            <Link to="/courses" className="active">Courses</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#enquire-now" className="header-btn hidden sm:inline-flex">
              Enquire Now
            </a>
            <button
              className="md:hidden text-brand p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-gray-200 transition"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative w-full pt-4 pb-14 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
              <Link to="/" className="hover:text-brand font-medium">Home</Link>
              <span>/</span>
              <Link to="/courses" className="hover:text-brand font-medium">Courses</Link>
              <span>/</span>
              <span className="text-brand font-bold">Personal Branding Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light animate-pulse" />
                  <span>Personal Branding Strategy Course in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Personal Branding Course in Coimbatore &ndash; <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Build Your Professional Identity</span> with Digital Skills
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Build Your Identity. Grow Your Influence. Turn Your Personal Brand into an Opportunity!
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Join Upsera Academy&apos;s Personal Branding Course in Coimbatore to develop a strong, professional personal brand identity in the digital world. Learn personal branding, content creation, LinkedIn optimisation, social media branding, and networking with professionals. Get hands-on training on building your brand, engaging with your target audience, and enhancing your professional growth.
                </p>

                {/* Highlight Bar (Strictly from PDF) */}
                <div className="flex flex-wrap items-center gap-4 mb-8 bg-white/95 backdrop-blur-sm border border-gray-100 px-5 py-3 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-black text-brand">
                    <Sparkles size={16} className="text-brand-light" />
                    <span>30% Theory · 70% Practical · 1M Training + 2M Internship</span>
                  </div>
                  <div className="h-4 w-px bg-gray-200 hidden sm:block" />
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

              {/* Right Column: Clean Editorial Photo Showcase (PDF Content Only) */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-white border-2 border-slate-200/90 shadow-2xl flex flex-col group">
                  <div className="bg-gradient-to-r from-[#262262] to-[#36308a] px-5 py-3 flex items-center justify-between text-white">
                    <span className="text-xs font-bold tracking-wide">Personal Branding Strategy</span>
                    <span className="text-[10px] font-semibold text-indigo-100">Coimbatore</span>
                  </div>

                  {/* Hero Photography Frame */}
                  <div className="relative overflow-hidden aspect-[16/11] bg-slate-100">
                    <img
                      src={personalBrandingHeroImg}
                      alt="Personal Branding Course in Coimbatore at Upsera Academy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  </div>

                  {/* PDF Core Pillars Footer */}
                  <div className="bg-white p-4 sm:p-5 text-left">
                    <div className="text-[11px] text-gray-500 font-semibold mb-3">
                      1 Month Training + 2 Months Real Project Internship
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-gray-700">
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>LinkedIn Optimization</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Content Creation</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Social Media Branding</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>AI Tools for Branding</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        
        {/* Section: Our Learning Approach (PDF Page 2) */}
        <section className="mb-24 relative">
          <div className="bg-gradient-to-br from-white via-indigo-50/30 to-indigo-50/20 rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-brand/15">
                Practical Transformation Model
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Our Learning Approach
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                At Upsera Academy, we follow a 30% theory | 70% practical learning model, combining one month (1) of focused training with two months (2) of internship experience. This enables our learners to achieve good knowledge in their subject areas, gain hands-on experience, perform various assignments &amp; get exposure to the industry.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">30%</div>
                <div className="text-xs font-bold text-gray-800">Concept Theory</div>
                <div className="text-[11px] text-gray-500 mt-1">Positioning psychology &amp; storytelling</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Hands-On Practice</div>
                <div className="text-[11px] text-gray-500 mt-1">Live profiles, design kits &amp; content launches</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Focused Training</div>
                <div className="text-[11px] text-gray-500 mt-1">LinkedIn, AI content &amp; brand guidelines</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Real Project Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Live portfolio campaigns &amp; client briefs</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Student Success Stories (Matching Digital Marketing Layout) */}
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
                    &ldquo;{student.quote}&rdquo;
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

        {/* Section: What Is Personal Branding Strategy? (PDF Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Identity &amp; Positioning
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
                What Is Personal Branding Strategy?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-4">
                Personal branding strategy is the process of building and promoting your professional identity to help people understand who you are, what you do, and what makes you unique.
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                It involves identifying your strengths, skills, values, and goals and presenting them through platforms like LinkedIn, Instagram, and other social media channels. A personal branding strategy helps you create a strong online presence, share useful content, build professional connections, and gain trust among your audience.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">1. Clear Positioning (UVP)</div>
                  <div className="text-[11px] text-gray-500 font-medium">Define your strengths, niche &amp; unique voice</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Eye size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">2. Consistent Visibility</div>
                  <div className="text-[11px] text-gray-500 font-medium">Show up strategically on LinkedIn, Reels &amp; Google</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">3. Audience Trust &amp; Inbound</div>
                  <div className="text-[11px] text-gray-500 font-medium">Attract offers, clients &amp; leadership opportunities</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of Personal Branding Strategies (Strictly from PDF Pages 3-4) */}
        <section className="mb-24 scroll-mt-20" id="types-of-branding">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Types of Personal Branding Strategies
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              There are different types of personal branding strategies that help individuals build their identity, showcase their skills, and grow their professional presence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {strategyTypes.map((item) => {
              const IconS = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center">
                        <IconS size={18} />
                      </div>
                      <span className="text-xs font-black text-brand bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-md">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Career Opportunities & Popular Roles */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Career Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Career Opportunities After Completing Personal Branding Strategy Course in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                Develop the creative and strategic skills required to build a personal brand, grow professional visibility, and explore career opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {careerRoles.map((role, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-brand/40 hover:shadow-sm transition-all flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand font-black text-xs flex items-center justify-center shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                    {role.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Outcomes of the Course (PDF Page 5) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-indigo-950 via-brand to-[#15123d] text-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-white/10">
            <span className="text-[11px] font-black tracking-widest text-indigo-300 uppercase bg-white/10 px-3 py-1 rounded-full">
              What You Will Achieve
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mt-3 mb-8 text-white">
              Outcomes of the Personal Branding Course
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courseOutcomes.map((item) => (
                <div
                  key={item.num}
                  className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 hover:bg-white/15 transition-all"
                >
                  <div className="text-2xl font-black text-indigo-300 mb-2">{item.num}</div>
                  <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Why Learn at Upsera Academy + Course Overview (PDF Pages 6-7) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Institutional Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for a Personal Branding Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy provides practical training in Personal Branding Strategy Courses in Coimbatore, helping students and professionals build a strong professional identity and online presence. Learn essential skills such as personal brand development, LinkedIn profile optimization, content creation, social media branding, audience engagement, and digital marketing strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {whyChooseUs.map((w, idx) => {
              const IconW = w.icon;
              return (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                        <IconW size={20} />
                      </div>
                      <span className="text-[10px] font-black uppercase text-brand bg-indigo-50 px-2.5 py-1 rounded-md">
                        {w.metric}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-gray-900 mb-1.5">{w.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">
                      {w.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Course Modules & Course Overview (Matching Digital Marketing Standard Layout) */}
        <section id="curriculum" className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-24 items-start scroll-mt-20">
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
                  <button
                    type="button"
                    onClick={() => toggleModuleAccordion(idx)}
                    className="w-full bg-brand text-white py-4 px-6 flex items-center justify-between font-semibold text-left cursor-pointer hover:bg-brand-light transition-colors duration-200"
                  >
                    <span className="text-sm sm:text-base">{idx + 1}. {module.title}</span>
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-300 flex-shrink-0 ml-2 ${openModuleAccordion === idx ? 'rotate-180' : ''}`}
                    />
                  </button>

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
                The Personal Branding Strategy Course in Coimbatore provides students and professionals with the skills needed to build a strong personal identity and professional online presence. This program helps learners understand personal branding techniques, digital platforms, and industry-relevant tools to develop and promote their personal brand effectively.
              </p>
              <p>
                Topics covered in the program include personal brand development, LinkedIn profile optimization, social media branding, content creation, brand storytelling, audience engagement, professional networking, online reputation management, and digital marketing strategies.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <Award size={18} className="text-brand-light" />
                  <span>ISO Certified</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <MonitorPlay size={18} className="text-brand-light" />
                  <span>Online &amp; Offline Classes</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand">
                  <Briefcase size={18} className="text-brand-light" />
                  <span>Placement Support</span>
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
                  <span>Download Detailed Syllabus &amp; Enquire</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Tools & Technologies You Will Master (Standardized Dual-Row Marquee Showcase) */}
        <section className="mb-24 scroll-mt-20" id="tools-technologies">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
                <Sparkles size={14} className="text-brand-light" />
                <span>Industry Stack &amp; AI Suites</span>
              </div>
              <div className="flex flex-col items-center mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                  Personal Branding Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Master platforms across social networking, design, content writing, AI tools, scheduling, SEO visibility, video creation, and portfolio publishing.
              </p>
            </div>

            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: Platforms, Design & Portfolio (Marquee LTR) */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...brandingPlatformsAndDesign, ...brandingPlatformsAndDesign].map((tool, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-2xs flex items-center gap-3.5 shrink-0 hover:border-brand/40 hover:shadow-md transition cursor-default"
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-50/80 text-brand flex items-center justify-center font-bold text-xs shrink-0">
                        {tool.icon}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-gray-900 leading-tight">
                          {tool.name}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-gray-500 font-medium mt-0.5">
                          {tool.role}
                        </div>
                      </div>
                      <span className="ml-2 text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 shrink-0">
                        {tool.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: AI Writing, Scheduling & SEO Visibility (Marquee RTL) */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...brandingAiAndGrowthTools, ...brandingAiAndGrowthTools].map((tool, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-2xs flex items-center gap-3.5 shrink-0 hover:border-brand/40 hover:shadow-md transition cursor-default"
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand-light flex items-center justify-center font-bold text-xs shrink-0">
                        {tool.icon}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-gray-900 leading-tight">
                          {tool.name}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-gray-500 font-medium mt-0.5">
                          {tool.role}
                        </div>
                      </div>
                      <span className="ml-2 text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-brand border border-indigo-100 shrink-0">
                        {tool.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Students Review (Standardized 3-Column Alumni Card Layout) */}
        <section className="mb-24 scroll-mt-20" id="student-reviews">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                Students Review
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Read authentic reviews from learners across Coimbatore, Palladam, and Madurai who transformed their digital identity at Upsera Academy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentReviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-slate-300 font-serif text-3xl font-black leading-none select-none">
                      &rdquo;
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed mb-6">
                    &ldquo;{rev.review}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#1b174a] text-white font-black text-xs flex items-center justify-center shrink-0 shadow-2xs">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-black text-gray-900 leading-tight">{rev.name}</div>
                      <div className="text-[11px] text-gray-500 flex items-center gap-1 font-medium mt-0.5">
                        <MapPin size={11} className="text-indigo-400" />
                        <span>{rev.location}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 bg-slate-100/90 border border-slate-200 px-2.5 py-1 rounded-md">
                    VERIFIED ALUM
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Course Highlights (PDF Pages 15-16) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Core Differentiators
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Personal Branding Course in Coimbatore &ndash; Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseHighlights.map((hl) => (
              <div
                key={hl.num}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-black text-sm mb-4">
                    {hl.num}
                  </div>
                  <h3 className="text-base font-black text-gray-900 mb-2">
                    {hl.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {hl.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Placement Support & Career Guidance (PDF Page 16) */}
        <section className="mb-24 scroll-mt-20" id="placement-support">
          <div className="bg-gradient-to-br from-white via-indigo-50/20 to-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-10">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                100% Career Assistance
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Placement Support &amp; Career Guidance
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                After successfully completing the Personal Branding Strategy Course in Coimbatore at Upsera Academy, students receive guidance to improve their professional identity and prepare for career opportunities. We support learners through resume building, interview preparation, personal brand development, and career guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {placementSteps.map((st) => (
                <div
                  key={st.step}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs hover:shadow-md transition"
                >
                  <div className="text-xs font-black text-brand bg-indigo-50 px-2.5 py-1 rounded-md inline-block mb-3">
                    Stage {st.step}
                  </div>
                  <h3 className="text-base font-black text-gray-900 mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Who Can Join (PDF Page 17) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Open Eligibility &middot; Zero Prior Experience Needed
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This Personal Branding Strategy Course?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The Personal Branding Strategy Course at Upsera Academy is suitable for anyone who wants to build a strong professional identity, improve their online presence, and showcase their skills. No prior knowledge of personal branding is required.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {whoCanJoin.map((w) => {
              const IconComp = w.icon;
              return (
                <div
                  key={w.num}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs text-center flex flex-col items-center hover:shadow-md hover:border-brand/40 transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 text-brand flex items-center justify-center mb-3">
                    <IconComp size={22} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-black text-gray-900 mb-1">
                    {w.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 leading-tight font-medium">
                    {w.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Certification (PDF Page 17) */}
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and personal branding strategy skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and prove your capability in managing real-world digital branding situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to build high-impact personal and executive brands.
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
                    <div className="text-sm font-black text-gray-900">Personal Branding Strategy &amp; Authority Growth</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering LinkedIn Optimization, Visual Branding, Storytelling &amp; AI Tools</div>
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

        {/* Section: How to Get Started at Upsera Academy (PDF Page 18) */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Admission Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              How to Get Started at Upsera Academy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy Getting Started Guide &ndash; 4 simple steps to begin your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">01</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Enquiry for the Course</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Approach Upsera Academy through our website, phone number or an enquiry form to get information about the courses and training programs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">02</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Course Guidance</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Approach our Upsera experts to get an insight into the course syllabus, course duration, practical training and internships along with career scope.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">03</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Select Your Course</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Choose the course that suits your interests and career path. Our experts will guide you with the further procedures.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">04</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Register For Admission</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Complete the admission details and registration process to get enrolled in your dream course.
              </p>
            </div>
          </div>
        </section>

        {/* Section: All 16 FAQs - Kraftshala Inspired Clean Architecture */}
        <section className="mb-24 scroll-mt-20" id="faqs">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                FAQs
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Frequently Asked Questions regarding Personal Branding Strategy Course in Coimbatore at Upsera Academy.
            </p>
          </div>

          {/* Kraftshala 2-Column Architecture: Left Vertical Sidebar + Right Clean Accordion */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-start">
              
              {/* Left Column: Vertical Category Sidebar */}
              <div className="w-full md:w-56 lg:w-64 shrink-0">
                {/* Mobile View */}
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

                {/* Desktop View */}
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

              {/* Right Column: Questions Accordion */}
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

            {/* Bottom Support Banner */}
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
                  href="tel:+919360514241"
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-bold border border-slate-200 transition-all flex items-center gap-1"
                >
                  <Phone size={12} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Capture Consultation Form (#enquire-now) */}
        <section className="mb-24 scroll-mt-20" id="enquire-now">
          <div className="bg-gradient-to-br from-[#262262] via-[#201c54] to-[#15123d] text-white rounded-[36px] p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-black tracking-widest uppercase">
                  <Sparkles size={13} className="text-indigo-300" />
                  <span>Free Brand Strategy Consultation</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Launch Your Personal Brand <br />
                  <span className="text-indigo-300">With Upsera Coimbatore</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our brand strategy mentors in Coimbatore to get your customized syllabus, LinkedIn audit, fee installments, and upcoming batch timings.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Free 1-on-1 LinkedIn Profile &amp; Positioning Review</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Full 9-Module Syllabus PDF &amp; 30+ AI Tool Guide</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>1 Month Focused Training + 2 Months Real Internship</span>
                  </div>
                </div>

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
                  Enquire for Personal Branding Course
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-5">
                  Fill in your details and our admission advisor will call you within 2 business hours.
                </p>

                <form onSubmit={handleEnrollSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Vani Priya"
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
                        placeholder="e.g. vani@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Preferred Mode
                    </label>
                    <select
                      name="mode"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    >
                      <option value="Classroom Offline (Coimbatore)">Classroom / Offline (Coimbatore Campus)</option>
                      <option value="Interactive Online">Interactive Live Online</option>
                      <option value="Weekend Executive Batch">Weekend Executive Batch</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Questions / Goals (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Ask about syllabus, LinkedIn growth, batch timings..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full py-3.5 px-6 rounded-xl bg-brand hover:bg-brand-light text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? (
                      <span>Sending Application...</span>
                    ) : formStatus === 'success' ? (
                      <span className="text-indigo-200">Application Submitted! We will call you soon.</span>
                    ) : (
                      <>
                        <span>Submit &amp; Get Course Syllabus</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </form>
              </div>

            </div>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}

export default PersonalBrandingCourse;
