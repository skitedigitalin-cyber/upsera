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
  MapPin,
  Code2,
  Cpu,
  Database,
  Terminal,
  FolderGit2,
  Server,
  GitBranch,
  ExternalLink,
  Play,
  Flame,
  TerminalSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import fullstackHeroImg from '../assets/fullstack-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function FullStackCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');
  const [faqSearchQuery, setFaqSearchQuery] = useState('');

  useEffect(() => {
    document.title = "Full Stack Course in Coimbatore";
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
    formData.append("course", "Full Stack Development Course in Coimbatore");
    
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

  // 8 Course Modules from Syllabus (PDF Pages 9-12)
  const courseModules = [
    {
      num: "01",
      title: "Web Development Fundamentals",
      badge: "Module 01",
      topics: [
        "Introduction to Web Development",
        "HTML5 and CSS3",
        "JavaScript Fundamentals",
        "Responsive Web Design",
        "Website Structure and Layout",
        "Git and GitHub Basics"
      ]
    },
    {
      num: "02",
      title: "Introduction to Vibe Coding & AI Tools",
      badge: "Module 02",
      topics: [
        "Introduction to Vibe Coding",
        "AI-Assisted Web Development",
        "Understanding AI Coding Tools",
        "ChatGPT for Coding",
        "AI Website Builders",
        "Prompt Engineering",
        "Writing Effective Coding Prompts",
        "Generating and Editing Code Using AI"
      ]
    },
    {
      num: "03",
      title: "Front-End Development",
      badge: "Module 03",
      topics: [
        "HTML, CSS and JavaScript",
        "React.js Fundamentals",
        "Components and Props",
        "React Hooks and State Management",
        "Responsive UI Design",
        "Forms and Validation",
        "API Integration",
        "AI-Assisted Front-End Development"
      ]
    },
    {
      num: "04",
      title: "Back-End Development",
      badge: "Module 04",
      topics: [
        "Introduction to Back-End Development",
        "Node.js Fundamentals",
        "Express.js Framework",
        "Server Creation and Configuration",
        "REST API Development",
        "Routing and Middleware",
        "CRUD Operations",
        "Authentication and Authorization",
        "AI-Assisted Back-End Development"
      ]
    },
    {
      num: "05",
      title: "Database Management",
      badge: "Module 05",
      topics: [
        "Introduction to Databases",
        "SQL and NoSQL Concepts",
        "MongoDB Fundamentals",
        "MySQL Basics",
        "Database Design and Modelling",
        "CRUD Operations",
        "MongoDB Atlas",
        "Database Integration Using AI Tools"
      ]
    },
    {
      num: "06",
      title: "MERN Stack Development",
      badge: "Module 06",
      topics: [
        "Introduction to MERN Stack",
        "MongoDB Integration",
        "Express.js Application Development",
        "React.js Front-End Development",
        "Node.js Back-End Development",
        "Front-End and Back-End Integration",
        "API Development and Integration",
        "User Authentication",
        "Full Stack Application Development"
      ]
    },
    {
      num: "07",
      title: "Advanced Vibe Coding & AI Application Development",
      badge: "Module 07",
      topics: [
        "Building Websites Using AI Prompts",
        "AI-Based Application Development",
        "AI-Generated Code Customisation",
        "Debugging and Error Fixing with AI",
        "Database and API Integration",
        "Building Dynamic Web Applications",
        "Improving Application Performance",
        "Testing AI-Generated Applications"
      ]
    },
    {
      num: "08",
      title: "Testing, Deployment & Projects",
      badge: "Module 08",
      topics: [
        "Application Testing and Debugging",
        "Code Review and Optimisation",
        "GitHub Version Control",
        "Website Hosting and Deployment",
        "Environment Variables",
        "Personal Portfolio Website",
        "Business Website",
        "E-commerce Application",
        "Full Stack MERN Project",
        "AI-Assisted Live Project Development"
      ]
    }
  ];

  // Types of Full Stack Development (Exact 7 Types from PDF Pages 3-5)
  const typesOfFullStack = [
    {
      id: "front-end",
      title: "1. Front End Development",
      icon: Laptop,
      desc: "This focuses on the interface development of websites. This means building user interfaces. Some common programming tools and technologies are HTML, CSS, JavaScript, and React.js."
    },
    {
      id: "back-end",
      title: "2. Back-End Development",
      icon: Terminal,
      desc: "Back-End Development is server side application development. It covers application logic, user authentication, application programming interfaces, and server administration, along with other aspects."
    },
    {
      id: "database",
      title: "3. Database Administration",
      icon: Database,
      desc: "This encompasses activities that deal with the storage and organization of database files and information. It is commonly implemented through various systems of databases such as MySQL and MongoDB."
    },
    {
      id: "api",
      title: "4. API Development & Integration",
      icon: Globe,
      desc: "The design and integration of REST APIs facilitates communication between application and software programs."
    },
    {
      id: "vibe-coding",
      title: "5. AI-Powered Development & Vibe Coding",
      icon: Zap,
      desc: "The next revolution of coding will leverage the power of artificial intelligence to make the coding process more efficient and user friendly. Developers will be able to build apps and write code with voice and text inputs using an artificial intelligence driven coding interface and programming language model."
    },
    {
      id: "project-dev",
      title: "6. Full Stack Project Development",
      icon: Layers,
      desc: "As part of the full stack development process, students learn to combine different frontend and backend frameworks and programming languages, database systems, and serverless tools. As students advance, they are given real life coding and deployment challenges to help them understand how to deliver an end to end web solution."
    },
    {
      id: "mern",
      title: "7. MERN Stack",
      icon: Cpu,
      desc: "MongoDB, Express, React and Node are the building blocks of a full stack framework, commonly known as the MERN stack. Developers use MERN for building applications on the frontend and backend using a single language, JavaScript."
    }
  ];

  // Popular Career Roles (Exact 11 Roles from PDF Page 6)
  const careerRoles = [
    "Full Stack Developer",
    "Front-End Developer",
    "Back-End Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Node.js Developer",
    "Python Developer",
    "Web Application Developer",
    "Software Developer",
    "Freelance Web Developer",
    "AI-Assisted Application Developer"
  ];

  // Common Things in MERN Stack Course (Exact from PDF Pages 7-8)
  const mernTopics = [
    "HTML & CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MERN Stack Integration",
    "API Development",
    "Git & GitHub",
    "AI Tools & Vibe Coding",
    "Real-Time Projects"
  ];

  // Course Outcomes (Exact 6 items from PDF Pages 6-7)
  const courseOutcomes = [
    { num: "01", text: "Acquisition of in-depth knowledge of Full Stack Development and current web technologies." },
    { num: "02", text: "Acquisition of proficiency in HTML, CSS, JavaScript, React.js, Node.js, Python, and MERN Stack." },
    { num: "03", text: "Acquisition of knowledge about AI-enabled coding and Vibe Coding to quickly develop applications." },
    { num: "04", text: "Acquisition of knowledge on developing responsive web applications." },
    { num: "05", text: "Acquisition of hands-on experience through assignment work, live project work, and internship training." },
    { num: "06", text: "Development of skills required for career success in the IT industry." }
  ];

  // Tools & Technologies (Exact 24 Tools from PDF Pages 12-13)
  const fullStackPlatforms = [
    { name: "HTML5", role: "Web Markup Standard", badge: "TECH", icon: "H5" },
    { name: "CSS3", role: "Styling & Responsive Layouts", badge: "TECH", icon: "C3" },
    { name: "JavaScript", role: "Core Programming Language", badge: "TECH", icon: "JS" },
    { name: "React.js", role: "Frontend UI Library", badge: "TECH", icon: "⚛" },
    { name: "Node.js", role: "Server-Side JavaScript Runtime", badge: "TECH", icon: "🟢" },
    { name: "Express.js", role: "Backend Web Framework", badge: "TECH", icon: "EX" },
    { name: "MongoDB", role: "NoSQL Document Database", badge: "TECH", icon: "🍃" },
    { name: "MySQL", role: "Relational SQL Database", badge: "TECH", icon: "DB" },
    { name: "Tailwind CSS", role: "Utility-First CSS Framework", badge: "TECH", icon: "TW" },
    { name: "Bootstrap", role: "Responsive UI Components", badge: "TECH", icon: "BS" }
  ];

  const fullStackAiTools = [
    { name: "Antigravity", role: "AI Coding & Vibe Coding", badge: "AI TOOL", icon: "✨" },
    { name: "Lovable", role: "AI Application Builder", badge: "AI TOOL", icon: "💜" },
    { name: "Claude", role: "AI Coding Intelligence", badge: "AI TOOL", icon: "🧠" },
    { name: "Replit", role: "Cloud Coding Environment", badge: "AI TOOL", icon: "⚡" },
    { name: "GitHub Copilot", role: "AI Code Assistant", badge: "AI TOOL", icon: "🤖" },
    { name: "ChatGPT", role: "Prompt-Driven Coding", badge: "AI TOOL", icon: "✳" },
    { name: "Git & GitHub", role: "Version Control & Repositories", badge: "DEVOPS", icon: "🐙" },
    { name: "Postman", role: "REST API Testing", badge: "DEVOPS", icon: "📬" },
    { name: "MongoDB Atlas", role: "Cloud Database Hosting", badge: "DEVOPS", icon: "☁" },
    { name: "Visual Studio Code", role: "Code Editor", badge: "DEVOPS", icon: "💻" },
    { name: "Vercel & Netlify", role: "Website Hosting & Deployment", badge: "DEVOPS", icon: "▲" },
    { name: "npm", role: "Node Package Manager", badge: "DEVOPS", icon: "📦" }
  ];

  // Student Reviews (5 items from PDF)
  const studentReviews = [
    {
      name: "Salim",
      location: "Coimbatore",
      role: "Junior Web Developer",
      review: "My experience at Upsera Academy was really good. I learned HTML, CSS, JavaScript, React.js, and Node.js from the basics. The trainer explained every concept clearly and provided practical tasks to improve my coding skills. The real-time projects helped me understand full stack development better."
    },
    {
      name: "Vivek",
      location: "Virudhunagar",
      role: "MERN Stack Engineer",
      review: "I was searching for a good Full Stack Development Course in Coimbatore and joined Upsera Academy. The training helped me understand MERN Stack, including MongoDB, Express.js, React.js, and Node.js. I also gained hands-on experience in developing web applications. The trainer was friendly and cleared all my doubts."
    },
    {
      name: "Periyasamy",
      location: "Tirupur",
      role: "Frontend Engineer",
      review: "Joining Upsera Academy was a great learning experience for me. I enjoyed the practical sessions and learned how to build responsive websites and dynamic web applications. The AI tools and Vibe Coding sessions were especially interesting and helped me understand modern development techniques."
    },
    {
      name: "Abinaya",
      location: "Madurai",
      role: "Full Stack Developer",
      review: "I joined the Full Stack Development course to improve my technical skills and career opportunities. The classes were easy to understand, even for a beginner like me. I learned front-end development, back-end development, database management, and API integration with good practical guidance."
    },
    {
      name: "Tharun",
      location: "Coimbatore",
      role: "Software Developer",
      review: "I had a great learning experience at Upsera Academy. The course covered HTML, CSS, JavaScript, React.js, Node.js, MERN Stack, and AI-powered coding tools. Working on real-time projects helped me improve my coding knowledge and gain confidence in developing web applications. I would recommend Upsera Academy to aspiring developers."
    }
  ];

  // Course Highlights (6 points from PDF)
  const courseHighlights = [
    {
      num: "01",
      title: "Learn By Working on Live Projects",
      desc: "Learn by working on assignments and live projects where you will build real websites, web applications & full stack solutions using the latest development technology."
    },
    {
      num: "02",
      title: "Get Full Stack Developer Training",
      desc: "Learn HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB & MySQL for complete frontend and backend development."
    },
    {
      num: "03",
      title: "AI Coding Skills with Vibe",
      desc: "Learn AI coding tools like Cursor AI, Lovable, Bolt.new, as well as ChatGPT which help you generate code, build applications, fix errors, and fast-track your dev workflow."
    },
    {
      num: "04",
      title: "Expert Guidance",
      desc: "Receive expert guidance from senior software developers through interactive classes, code reviews, and clearing your doubts while developing your Vibe coding skills."
    },
    {
      num: "05",
      title: "Internship & Industry Experience",
      desc: "Finish one month of structured training followed by two months of hands-on internship in order to put your learning into real commercial practice."
    },
    {
      num: "06",
      title: "Career & Portfolio Building",
      desc: "Develop practical projects, build your professional GitHub portfolio, improve technical interviewing skills & get placement assistance for your future career prospects."
    }
  ];

  // Placement Support 6 Steps (PDF Page 16-17)
  const placementSteps = [
    { step: "01", title: "Placement Assistance", desc: "Dedicated recruitment cell connecting you directly with hiring IT companies, SaaS startups, and corporate tech enterprises." },
    { step: "02", title: "Resume Building", desc: "ATS-optimized tech resumes showcasing verified full-stack projects, GitHub repositories, and tech stacks mastered." },
    { step: "03", title: "Interview Preparation", desc: "Rigorous preparation covering technical data structures, JavaScript coding drills, live machine tests, and system architecture." },
    { step: "04", title: "Career Guidance Sessions", desc: "One-on-one sessions with senior engineers to identify your niche (Frontend, Backend, MERN, or AI-Assisted Development)." },
    { step: "05", title: "Mock Interview Sessions", desc: "Comprehensive technical and HR mock interview rounds with actionable feedback to build real workplace interview confidence." },
    { step: "06", title: "Job Readiness Training", desc: "Agile sprint training, Jira workflows, Git collaboration, corporate communication etiquette, and seamless onboarding prep." }
  ];

  // Who Can Join (6 categories from PDF)
  const whoCanJoin = [
    { num: "01", title: "Students", desc: "Acquire in-demand software skills while studying to secure high-paying placements right after college.", icon: GraduationCap },
    { num: "02", title: "Freshers", desc: "Learn practically and get job-ready for your first software developer role with a verified portfolio.", icon: Rocket },
    { num: "03", title: "Working Professionals", desc: "Upskill to modern MERN Stack and AI Vibe Coding to accelerate career growth and switch to higher salary bands.", icon: Briefcase },
    { num: "04", title: "Entrepreneurs", desc: "Build websites and web applications for your own business ventures using full stack technologies and AI tools.", icon: Building2 },
    { num: "05", title: "Freelancers", desc: "Offer high-ticket full-stack web development services to global clients and build independent revenue streams.", icon: Laptop },
    { num: "06", title: "Career Changers", desc: "Transition smoothly from non-technical backgrounds into the booming IT industry with step-by-step mentorship.", icon: Compass }
  ];

  const faqCategories = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'internship', label: 'Screening & Labs' },
    { id: 'placements', label: 'Placement' },
    { id: 'fees', label: 'Fee' }
  ];

  // 15 FAQs (Complete from PDF - Categorized)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. Which is the best Full Stack Developer course in Coimbatore?",
      a: "The best course must have an updated syllabus, practical training, live projects, and guaranteed internships. Career-based training offered at Upsera Academy is the premier choice in Coimbatore, combining MERN Stack with modern AI Vibe Coding tools and dedicated placement drives."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. What is the duration of the course?",
      a: "The course offered at Upsera Academy consists of 1 month of intensive classroom training followed by 2 months of hands-on project internship (Total 3 Months), ensuring students gain real-world industry experience."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the course fees?",
      a: "The course fee varies based on the specialization batch and training duration. Upsera Academy provides flexible installment payment options and early enrollment discounts. Please get in touch with our admissions team at +91 93605 14241 for detailed fee structures."
    },
    {
      id: 4,
      categories: ["all", "eligibility", "training"],
      q: "4. Is it possible to learn web development without knowing coding?",
      a: "Yes! Even absolute beginners with no prior programming experience can begin their learning journey from scratch. We start with fundamental HTML, CSS, and basic JavaScript concepts before advancing to React, Node, and AI-assisted workflows."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who is eligible for this course?",
      a: "Students, college freshers, engineering and arts graduates, working professionals, and people changing careers who want to develop software and enter the IT industry are fully eligible to join."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. What technologies do I get to learn?",
      a: "You will master HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, MySQL, Tailwind CSS, REST APIs, Git & GitHub, and AI coding tools such as Cursor AI, Lovable, Claude, and ChatGPT."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is web development a good career option in Coimbatore?",
      a: "Yes. Web development provides massive career opportunities in Coimbatore, Chennai, Bangalore, and globally across IT service companies, software product companies, startups, and remote tech firms."
    },
    {
      id: 8,
      categories: ["all", "training"],
      q: "8. What will I learn in this training?",
      a: "You will learn complete front-end development, back-end development, database management, REST API architecture, AI-powered Vibe Coding, and full website deployment."
    },
    {
      id: 9,
      categories: ["all", "internship", "placements"],
      q: "9. Will I get an internship after doing training?",
      a: "Yes. Upsera Academy provides a guaranteed 2-month internship after the 1-month intensive training program where you work on live commercial client projects."
    },
    {
      id: 10,
      categories: ["all", "placements", "eligibility"],
      q: "10. Are freshers eligible for jobs after completing the course?",
      a: "Yes. Freshers can qualify for job positions like Junior Web Developer, Front-End Developer, Back-End Developer, MERN Stack Developer, and Full Stack Developer."
    },
    {
      id: 11,
      categories: ["all", "training"],
      q: "11. Will I get a certificate after completing the course?",
      a: "Yes. An industry-recognized certification is provided by Upsera Academy upon successful completion of the course and practical capstone projects."
    },
    {
      id: 12,
      categories: ["all", "placements"],
      q: "12. Can I do freelancing after completing the course?",
      a: "Yes. You can provide freelance services in full-stack website development, custom web applications, SaaS MVPs, and website maintenance on platforms like Upwork and Fiverr."
    },
    {
      id: 13,
      categories: ["all", "training"],
      q: "13. Which is the Best MERN Stack Course in Coimbatore?",
      a: "At Upsera Academy, you get a hands-on MERN Stack Course which teaches you the complete concepts of MongoDB, Express.js, React.js, and Node.js with real-time projects and modern AI tooling."
    },
    {
      id: 14,
      categories: ["all", "training", "placements"],
      q: "14. What are the advantages of taking up a MERN Stack Course?",
      a: "Taking a MERN Stack Course allows you to learn both frontend and backend development with a single language (JavaScript), build scalable modern applications, gain practical project exposure, and quickly launch a career in tech."
    },
    {
      id: 15,
      categories: ["all", "eligibility"],
      q: "15. Can I enroll in the program without getting my degree certificate?",
      a: "Yes. College students and pre-final/final year students can enroll in the course even before receiving their formal degree certificate."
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
              <span className="text-brand font-bold">Full Stack Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light animate-pulse" />
                  <span>Full Stack Development Training in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Best Full Stack Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Course in Coimbatore</span> with AI &amp; Vibe Coding
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Learn Full Stack Development with AI &amp; Vibe Coding. Build Your Career
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Get Trained in Full Stack Development using HTML, CSS, JavaScript, React.js, Node.js, Python and also AI-powered Vibe Coding at Upsera Academy, Coimbatore. Get trained in real-life projects, develop cutting-edge technologies, and get ready for jobs through the best full stack developer course in Coimbatore.
                </p>

                {/* Rating & Highlight Bar */}
                <div className="flex items-center gap-4 flex-wrap mb-7 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs w-full sm:w-auto">
                  <div className="flex items-center gap-1.5 pr-4 border-r border-slate-200">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-xs font-black text-gray-900">Ratings &amp; Reviews</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-brand">
                    <Award size={16} className="text-brand-light" />
                    <span>30% Theory · 70% Practical · 1M Training + 2M Internship</span>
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

              {/* Right Column: Visual Developer Studio Showcase */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-white border-2 border-indigo-200/80 shadow-2xl flex flex-col group">
                  <div className="bg-gradient-to-r from-[#262262] to-[#36308a] px-5 py-3 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <Code2 size={15} className="text-indigo-200" />
                      <span className="text-xs font-bold tracking-wide">Full Stack + AI &amp; Vibe Coding</span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full">
                      Upsera Academy
                    </span>
                  </div>

                  <div className="relative overflow-hidden aspect-[16/11]">
                    <img 
                      src={fullstackHeroImg} 
                      alt="Upsera Academy Full Stack Developer Training in Coimbatore" 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                    />
                  </div>

                  <div className="bg-white p-4 sm:p-5 border-t border-slate-100 text-left">
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-gray-700">
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>HTML, CSS &amp; JavaScript</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>React.js, Node.js &amp; MERN</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>AI &amp; Vibe Coding</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>2 Months Real Internship</span>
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

        {/* Section: Our Learning Approach (Page 2) */}
        <section className="mb-24 relative">
          <div className="bg-gradient-to-br from-white via-indigo-50/30 to-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Pedagogy &amp; Practical Training
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Our Learning Approach
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                At Upsera Academy, we strictly follow a 30% theory | 70% practical learning model, combining one month (1) of focused training with two months (2) of internship experience. This enables our learners to achieve good knowledge in their subject areas, gain hands-on experience, perform various assignments &amp; get exposure to the industry.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">30%</div>
                <div className="text-xs font-bold text-gray-800">Concept Theory</div>
                <div className="text-[11px] text-gray-500 mt-1">Deep fundamentals &amp; architectural patterns</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Hands-on Drills</div>
                <div className="text-[11px] text-gray-500 mt-1">Live codebases, APIs &amp; debugging sessions</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Classroom Lab</div>
                <div className="text-[11px] text-gray-500 mt-1">MERN Stack &amp; Vibe Coding mastery</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Real Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Live commercial projects with agency mentors</div>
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

        {/* Section: What Is Full Stack Development? (Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Industry Overview
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
              What Is Full Stack Development?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-6">
              Full Stack Development refers to the process of developing both the front-end &amp; back-end of web applications. Some of the technologies used in Full Stack Development include HTML, CSS, JavaScript, React.js, Node.js, Python, MERN Stack (which refers to MongoDB, Express.js, React.js, and Node.js) as well as databases.
            </p>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-6">
              Full Stack Developers develop user-friendly websites, handle server-side tasks &amp; manage the data side of web development projects. Studying Full Stack Development can help students learn how to code and pursue great careers in the IT industry.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Laptop size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Front-End UI</div>
                  <div className="text-[11px] text-gray-500">React.js &amp; Responsive Layouts</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Terminal size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Back-End Server</div>
                  <div className="text-[11px] text-gray-500">Node.js, Express &amp; REST APIs</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Database size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Database Engine</div>
                  <div className="text-[11px] text-gray-500">MongoDB Atlas &amp; MySQL</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of Full Stack Development (Exact 7 Types from PDF Pages 3-5) */}
        <section className="mb-24 scroll-mt-20" id="types-of-fullstack">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Full Stack Overview
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Types of Full Stack Development
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Full Stack Development comprises various technologies, tools &amp; frameworks which come together to develop modern web applications. There is a unique role played by each of these technologies in developing web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {typesOfFullStack.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-brand/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center mb-4">
                      <IconComp size={22} />
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Career Opportunities & Popular Career Roles (PDF Pages 5-6) */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Career Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Career Opportunities After Completing a Full Stack Course in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                A Full Stack Developer course in Coimbatore helps students explore exciting career opportunities in web development, software development, MERN Stack &amp; AI-powered application development.
              </p>
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-wider text-gray-400 mb-4">
                Popular Career Roles
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {careerRoles.map((role, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-brand/40 hover:shadow-sm transition-all flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-black text-xs shrink-0">
                      <Briefcase size={15} />
                    </div>
                    <div className="text-sm font-black text-gray-900">{role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Outcomes of the Course (PDF Pages 6-7) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-indigo-950 via-brand to-[#15123d] text-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-white/10">
            <span className="text-[11px] font-black tracking-widest text-indigo-300 uppercase bg-white/10 px-3 py-1 rounded-full">
              What You Will Achieve
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mt-3 mb-8 text-white">
              Outcomes of the Course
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

        {/* Section: What Are the Common Things You Can Learn in a MERN Stack Course in Coimbatore? (PDF Pages 7-8) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              MERN Stack Skills
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand mt-3 mb-3">
              What Are the Common Things You Can Learn in a MERN Stack Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-6">
              A MERN Stack Course in Coimbatore teaches you how to develop dynamic, responsive &amp; scalable web applications using MongoDB, Express.js, React.js, and Node.js. It helps you gain practical coding skills and also build real-world applications.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {mernTopics.map((topic, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 text-xs font-bold text-gray-800">
                  <CheckCircle2 size={15} className="text-brand shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Why Learn at Upsera Academy + Course Overview (PDF Pages 8-9) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Why Choose Us?
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for Full Stack Developer Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              At Upsera Academy, we offer Full Stack course in Coimbatore training for industries in Coimbatore. The training provided is aimed at offering you the best skills in demand in web development today. Our experienced trainers will ensure you learn through practical projects in MERN Stack, modern technologies, AI software &amp; Vibe Coding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <CheckCircle2 size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Practical Training</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">70% practical training.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Users size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Expert Trainers</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Train with expert trainers.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Zap size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Latest Curriculum</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Learn the latest tools of Full Stack Development, MERN Stack &amp; AI Vibe Coding.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Briefcase size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Internships</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Gain practical experience.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Compass size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Job Guidance</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Receive guidance for your career.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Fees</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Reasonable fee structure.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Award size={22} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Certifications</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">Get certified through our courses.</p>
            </div>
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
                The Full Stack Development Training is designed to provide knowledge on all the necessary concepts, technologies, and tools needed for building web applications. Technologies such as HTML, CSS, JavaScript, React.js, Node.js, Python &amp; MERN Stack can be learned in this course and become a Full Stack Developer.
              </p>
              <p>
                Students will learn Front End Development, Back End Development, Database Management, API, AI-powered software development, and Vibe Coding in this course.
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

        {/* Section: Tools & Technologies (Page 12-13) */}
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
                  Full Stack Development Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Hands-on full stack training on industry-leading frameworks and next-gen AI tools. Work on live production codebases with real databases, modern APIs, and cloud deployments.
              </p>
            </div>

            {/* Interactive Showcase Container: Live Platform & AI Integration */}
            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: Frameworks & Platforms (Marquee LTR) */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...fullStackPlatforms, ...fullStackPlatforms].map((tool, idx) => (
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

              {/* Row 2: AI Suites & DevOps (Marquee RTL) */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...fullStackAiTools, ...fullStackAiTools].map((tool, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-2xs flex items-center gap-3.5 shrink-0 hover:border-brand/40 hover:shadow-md transition cursor-default"
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold text-xs shrink-0">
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

        {/* Section: Students Review (Page 13-15) */}
        <section className="mb-24 scroll-mt-20" id="student-reviews">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                Students Review
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Read authentic reviews from learners across Coimbatore, Virudhunagar, Tirupur, and Madurai who transformed their development skills at Upsera Academy.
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
                    "{rev.review}"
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

        {/* Section: Course Highlights (Page 15-16) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Core Differentiators
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Full Stack Development Training in Coimbatore – Highlights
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

        {/* Section: Placement Support & Career Guidance (Page 16-17) */}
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
                After successfully completing the Full Stack Developer course at Upsera Academy, we support the students in preparing themselves for career opportunities through placement assistance, interview preparation, and guidance.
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

        {/* Section: Who Can Join (Page 17) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Audience Eligibility
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This Full Stack Training in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The Best Full Stack Course in Coimbatore at Upsera Academy is ideal for individuals interested in acquiring the necessary skills required in web development, learning new technologies &amp; even exploring career prospects within the IT industry.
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

        {/* Section: Certification (Page 18) */}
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and software development skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and also prove your capability in dealing with practical development situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to get into the software development and IT industry.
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
                    <div className="text-sm font-black text-gray-900">Full Stack Web Development &amp; AI Vibe Coding</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB &amp; AI Tools</div>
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

        {/* Section: How to Get Started (Page 18-19) */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Admission Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              How to Get Started at Upsera Academy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy Getting Started Guide – 4 simple steps to begin your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">01</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Enquiry for the Course</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Approach Upsera Academy through our website, phone number or enquiry form to get information about courses and training programs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">02</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Course Guidance</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Approach our Upsera experts to get an insight into the course syllabus, duration, practical training and internships along with career scope.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">03</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Select Your Course</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Choose the course that suits your interests and career path. Our experts will guide you with the further admission procedures.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="text-2xl font-black text-brand mb-2">04</div>
              <h3 className="text-sm font-black text-gray-900 mb-2">Register For Admission</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Complete the admission details and registration process to get enrolled in your dream course and reserve your batch seat.
              </p>
            </div>
          </div>
        </section>

        {/* Section: All 15 FAQs - Kraftshala Inspired Clean Architecture */}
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
              Frequently Asked Questions regarding Full Stack Development Course in Coimbatore at Upsera Academy.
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
                  <span>Free Career Consultation</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Book Your Seat for <br />
                  <span className="text-indigo-300">Full Stack + Vibe Coding Batch</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our senior engineering mentors in Coimbatore to get your customized syllabus, fee details, installment schedules, and upcoming batch timings.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Free 1-on-1 Technical Counseling &amp; Code Review</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Full Syllabus PDF &amp; Software Tool Suite Breakdown</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Guaranteed 2-Month Real Client Project Internship</span>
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
                  Enquire for Full Stack Course
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-5">
                  Fill in your details and our admission counselor will call you within 2 business hours.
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
                      placeholder="e.g. Karthik Raj"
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
                        placeholder="e.g. karthik@example.com"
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
                      <option value="Weekend Professional Batch">Weekend Professional Batch</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Questions / Notes (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Ask about syllabus, batch timings or scholarship..."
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

export default FullStackCourse;
