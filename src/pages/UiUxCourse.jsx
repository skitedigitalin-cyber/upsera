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
  Layers,
  Phone,
  Laptop,
  Star,
  GraduationCap,
  Building2,
  Compass,
  Zap,
  Check,
  HelpCircle,
  MapPin,
  PenTool,
  Layout,
  Palette,
  MousePointerClick,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import uiuxHeroImg from '../assets/uiux-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function UiUxCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    document.title = "UI UX Designer Course in Coimbatore";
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
    formData.append("course", "UI UX Designer Course in Coimbatore");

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

  // Exact 6 Types of UI/UX Design (PDF Pages 3-4)
  const uiuxTypes = [
    {
      num: "01",
      title: "User Research & UX Strategy",
      icon: Search,
      desc: "User research is basically understanding users' requirements, behavior and their expectations through surveys, interviews, competitors' research and user personas."
    },
    {
      num: "02",
      title: "Wireframing & Information Architecture",
      icon: Layout,
      desc: "The wireframing process mainly concentrates on designing the structure and layout of websites and applications which include page layouts, navigation, information architecture, etc."
    },
    {
      num: "03",
      title: "UI Design & Visual Design",
      icon: Palette,
      desc: "UI Design is basically concentrating on the look of the website or application which is composed of colors, typography, icons, buttons, space, layouts, etc."
    },
    {
      num: "04",
      title: "Prototyping & Interaction Design",
      icon: MousePointerClick,
      desc: "The prototyping process basically involves designing interactive versions of websites and mobile applications which are clickable and contain interactive experiences of users."
    },
    {
      num: "05",
      title: "Responsive Design & Design Systems",
      icon: Layers,
      desc: "Responsive design is important for ensuring that the websites and applications are able to work seamlessly on desktops, tablets, and mobiles. Design systems can aid in consistency using reusable design elements, components, and guidelines."
    },
    {
      num: "06",
      title: "Professional UI/UX Project Development",
      icon: PenTool,
      desc: "The students get hands-on experience while learning how to use UI/UX concepts, wireframes, prototypes, visual designs, and AI-driven tools to create professional projects such as websites, mobile apps, dashboards, and e-commerce sites."
    }
  ];

  // Exact 10 Popular Career Roles (PDF Page 5)
  const popularRoles = [
    "UI Designer",
    "UX Designer",
    "UI/UX Designer",
    "Product Designer",
    "Web Designer",
    "Mobile App Designer",
    "UX Researcher",
    "Interaction Designer",
    "Visual Designer",
    "Freelance UI/UX Designer"
  ];

  // Exact 6 Outcomes of the Course (PDF Pages 5-6)
  const courseOutcomes = [
    { num: "01", text: "Gain complete knowledge of design principles, methods, and tools used in the field of UI/UX." },
    { num: "02", text: "Learn how to work with industry-standard tools like Figma, wireframes, prototypes, and AI-based design tools." },
    { num: "03", text: "Learn about user research, user journeys, interaction design, and responsive layouts." },
    { num: "04", text: "Design professional websites, mobile applications, and interactive prototypes." },
    { num: "05", text: "Work on real-life design projects and develop a high-quality portfolio." },
    { num: "06", text: "Build the skills required for a successful career in the field of UI/UX design." }
  ];

  // Exact 7 Why Choose Us Points (PDF Pages 6-7)
  const whyChooseUs = [
    { title: "Practical Training", metric: "70% Practical", icon: Zap, desc: "70% practical training." },
    { title: "Expert Trainers", metric: "Experts", icon: Users, desc: "Train with expert trainers." },
    { title: "Latest Curriculum", metric: "Updated", icon: Sparkles, desc: "Learn the latest tools of UI/UX Design." },
    { title: "Internships", metric: "Practical", icon: Briefcase, desc: "Gain practical experience." },
    { title: "Job Guidance", metric: "Career", icon: Compass, desc: "Receive guidance for your career." },
    { title: "Fees", metric: "Reasonable", icon: CheckCircle2, desc: "Reasonable fee structure." },
    { title: "Certifications", metric: "Certified", icon: Award, desc: "Get certified through our courses." }
  ];

  // Exact 9 Course Modules (PDF Pages 7-11)
  const courseModules = [
    {
      num: "01",
      title: "Introduction to UI/UX Design",
      badge: "Module 01",
      topics: [
        "Introduction to UI and UX Design",
        "Understanding UI vs UX Design",
        "Principles of User-Centered Design",
        "Importance of UI/UX in Digital Products",
        "Understanding Design Thinking",
        "User Research Fundamentals",
        "Understanding User Needs and Behaviour",
        "Introduction to Design Process",
        "Types of Digital Products and Interfaces"
      ]
    },
    {
      num: "02",
      title: "Design Thinking & User Research",
      badge: "Module 02",
      topics: [
        "Introduction to Design Thinking",
        "Understanding User Problems",
        "Empathy Mapping",
        "User Persona Creation",
        "User Journey Mapping",
        "Competitor Analysis",
        "User Interviews and Surveys",
        "Identifying User Pain Points",
        "Information Gathering and Analysis",
        "Defining Design Problems"
      ]
    },
    {
      num: "03",
      title: "UI/UX Research & Information Architecture",
      badge: "Module 03",
      topics: [
        "Introduction to Information Architecture",
        "Understanding User Flows",
        "Creating User Flow Diagrams",
        "Website and App Navigation Structure",
        "Sitemap Creation",
        "Content Organisation",
        "Wireframing Fundamentals",
        "Low-Fidelity Wireframes",
        "High-Fidelity Wireframes",
        "Designing User-Friendly Navigation"
      ]
    },
    {
      num: "04",
      title: "UI Design Fundamentals",
      badge: "Module 04",
      topics: [
        "Introduction to User Interface Design",
        "Design Principles and Visual Hierarchy",
        "Colour Theory and Colour Psychology",
        "Typography and Font Selection",
        "Layout and Spacing",
        "Alignment and Consistency",
        "Grid Systems and Design Layouts",
        "Buttons, Icons and UI Elements",
        "Visual Design Principles",
        "Creating Responsive User Interfaces"
      ]
    },
    {
      num: "05",
      title: "Figma – UI/UX Design Tool",
      badge: "Module 05",
      topics: [
        "Introduction to Figma",
        "Understanding the Figma Workspace",
        "Frames, Layers and Components",
        "Shapes, Text and Design Elements",
        "Working with Colours and Typography",
        "Auto Layout and Constraints",
        "Components and Variants",
        "Styles and Design Libraries",
        "Creating Interactive Prototypes",
        "Collaboration and Team Workflows"
      ]
    },
    {
      num: "06",
      title: "Advanced UI Design & Design Systems",
      badge: "Module 06",
      topics: [
        "Introduction to Design Systems",
        "Creating Reusable UI Components",
        "Component Libraries and Variants",
        "Design Tokens and Styles",
        "Responsive Design Principles",
        "Mobile App Interface Design",
        "Website and Dashboard Design",
        "Landing Page Design",
        "Consistency Across Digital Products",
        "Creating Professional UI Designs"
      ]
    },
    {
      num: "07",
      title: "UX Design & Prototyping",
      badge: "Module 07",
      topics: [
        "Introduction to User Experience Design",
        "Understanding User Interaction",
        "Creating Interactive Wireframes",
        "Low-Fidelity and High-Fidelity Prototyping",
        "Microinteractions and Animations",
        "Interactive User Flows",
        "Clickable Prototype Creation",
        "Usability Testing",
        "User Feedback and Design Improvements",
        "Improving User Experience"
      ]
    },
    {
      num: "08",
      title: "AI-Powered UI/UX Design",
      badge: "Module 08",
      topics: [
        "Introduction to AI in UI/UX Design",
        "AI-Assisted Design Workflows",
        "AI Tools for UI/UX Designers",
        "AI-Based Wireframe Generation",
        "AI-Powered UI Design Creation",
        "Prompt Engineering for Design",
        "AI Image and Visual Asset Generation",
        "AI-Assisted Content and UX Writing",
        "AI Tools for Design Research",
        "Improving Design Productivity with AI"
      ]
    },
    {
      num: "09",
      title: "Portfolio Development & Live Projects",
      badge: "Module 09",
      topics: [
        "Website UI Design Project",
        "Mobile App UI/UX Design Project",
        "E-commerce Website Design",
        "Dashboard Design Project",
        "Landing Page Design Project",
        "User Research and Persona Development",
        "Wireframe and Prototype Creation",
        "Complete UI/UX Design Case Study",
        "Building a Professional Design Portfolio",
        "Presenting Design Projects",
        "Client-Based Design Assignments",
        "Interview Preparation and Career Guidance"
      ]
    }
  ];

  // Exact PDF Tools & Technologies (Pages 11-12)
  const uiuxCoreTools = [
    { name: "Figma", role: "UI/UX Design & Prototyping Tool", badge: "UI/UX", icon: "Fg" },
    { name: "Adobe XD", role: "UI/UX Design & Prototyping Tool", badge: "UI/UX", icon: "Xd" },
    { name: "Sketch", role: "UI/UX Design & Prototyping Tool", badge: "UI/UX", icon: "Sk" },
    { name: "Framer", role: "Prototyping & Website Design Tool", badge: "PROTOTYPING", icon: "Fr" },
    { name: "Axure RP", role: "Interactive Wireframing & Prototyping", badge: "PROTOTYPING", icon: "Ax" },
    { name: "Balsamiq", role: "Wireframing & UX Research Tool", badge: "WIREFRAMING", icon: "Bq" },
    { name: "Miro", role: "Collaboration & UX Mapping", badge: "UX RESEARCH", icon: "Mr" },
    { name: "FigJam", role: "Wireframing & Ideation Board", badge: "UX RESEARCH", icon: "Fj" },
    { name: "Maze", role: "Usability & UX Testing", badge: "UX RESEARCH", icon: "Mz" },
    { name: "Optimal Workshop", role: "Information Architecture & UX Research", badge: "UX RESEARCH", icon: "Ow" },
    { name: "Adobe Photoshop", role: "Graphic & Visual Design Tool", badge: "VISUAL", icon: "Ps" },
    { name: "Adobe Illustrator", role: "Vector & Icon Design Tool", badge: "VISUAL", icon: "Ai" },
    { name: "Canva", role: "Graphic & Visual Design Tool", badge: "VISUAL", icon: "Cn" },
    { name: "Affinity Designer", role: "Vector & UI Graphics Tool", badge: "VISUAL", icon: "Af" }
  ];

  const uiuxAiAndWebTools = [
    { name: "ChatGPT", role: "AI Tool for UI/UX Research & Content", badge: "AI TOOL", icon: "💡" },
    { name: "Uizard", role: "AI Wireframe & UI Generation", badge: "AI TOOL", icon: "✨" },
    { name: "Relume AI", role: "AI Sitemap & Wireframe Builder", badge: "AI TOOL", icon: "⚡" },
    { name: "Galileo AI", role: "AI UI Design Generation", badge: "AI TOOL", icon: "🎨" },
    { name: "Adobe Firefly", role: "AI Visual Asset Generation", badge: "AI TOOL", icon: "🔥" },
    { name: "Webflow", role: "Website Design & Development Tool", badge: "WEBSITE", icon: "Wf" },
    { name: "WordPress", role: "Website Design Platform", badge: "WEBSITE", icon: "Wp" },
    { name: "Google Fonts", role: "Typography & Font System", badge: "DESIGN SYSTEM", icon: "Gf" },
    { name: "Material Design", role: "UI Design System & Guidelines", badge: "DESIGN SYSTEM", icon: "Md" }
  ];

  // Exact 5 Student Reviews (PDF Pages 12-14)
  const studentReviews = [
    {
      name: "Nishanth",
      location: "Coimbatore",
      review: "I joined Upsera Academy to learn a UI UX design course in coimbatore from scratch. Initially, I found Figma and wireframing a little difficult, but the practical training helped me understand the design process. I can now create website layouts and mobile app designs with more confidence."
    },
    {
      name: "Aishwarya",
      location: "Tiruppur",
      review: "I joined Upsera Academy as a beginner and learned UI design, UX research, wireframing, and prototyping. The trainers guided me in building my portfolio and preparing for interviews. This helped me understand what companies expect from a junior UI/UX Designer."
    },
    {
      name: "Jenifer",
      location: "Madurai",
      review: "Before joining this course, I had very little knowledge of UI/UX design. I learned how to use Figma, create wireframes, design user interfaces, and build interactive prototypes. The training made designing much easier for me."
    },
    {
      name: "Renuka Devi",
      location: "Coimbatore",
      review: "The best part of the training was the hands-on project experience. I learned about website design, mobile app interfaces, typography, colors, and user experience. The practical sessions helped me improve my creativity and design skills."
    },
    {
      name: "Anish Kumar",
      location: "Salem",
      review: "Upsera Academy provided a good learning experience. I especially liked the Figma training and the guidance provided during projects. I now have a better understanding of UI/UX design concepts and how to create user-friendly digital experiences."
    }
  ];

  // Exact 6 Course Highlights (PDF Pages 14-15)
  const courseHighlights = [
    { num: "01", title: "Learning Through Live Projects", desc: "Learn practical assignments and live projects to design professional websites, mobile apps, dashboards, and e-commerce designs." },
    { num: "02", title: "Professional UI/UX Designing", desc: "Learn about designing using Figma, UI design, UX design research, wireframing, prototyping, interaction design, and responsive design." },
    { num: "03", title: "AI-enabled UI/UX Design", desc: "Understand AI-enabled design tools that help in generating design concepts, making layouts, and improving design process workflows." },
    { num: "04", title: "Learn From Expert Mentors", desc: "Learn the art of designing from experienced trainers through interactive classes, practical learning, and mentoring sessions." },
    { num: "05", title: "Industry Learning and Internships", desc: "Learn about real-time design workflows through practical assignments and discussions and also through internships." },
    { num: "06", title: "Career Growth and Portfolio Building", desc: "Create your own portfolio in UI/UX design and improve upon your problem solving and presentation skills." }
  ];

  // Exact 6 Placement Support Steps (PDF Page 15)
  const placementSteps = [
    { step: "01", title: "Placement Assistance" },
    { step: "02", title: "Resume Building" },
    { step: "03", title: "Interview Preparation" },
    { step: "04", title: "Career Guidance Sessions" },
    { step: "05", title: "Mock Interview Sessions" },
    { step: "06", title: "Job Readiness Training" }
  ];

  // Exact 6 Who Can Join Items (PDF Page 16)
  const whoCanJoin = [
    { num: "01", title: "Students", icon: GraduationCap },
    { num: "02", title: "Freshers", icon: Zap },
    { num: "03", title: "Professionals", icon: Briefcase },
    { num: "04", title: "Entrepreneurs", icon: Building2 },
    { num: "05", title: "Freelancers", icon: Laptop },
    { num: "06", title: "Career Changers", icon: Compass }
  ];

  // Exact 4 Getting Started Steps (PDF Page 17)
  const gettingStartedSteps = [
    { num: "01", title: "Enquiry for the Course", desc: "Approach Upsera Academy through our website, phone number or an enquiry form to get information about the courses and training programs." },
    { num: "02", title: "Course Guidance", desc: "Approach our Upsera experts to get an insight into the course syllabus, course duration, practical training and internships along with career scope." },
    { num: "03", title: "Select Your Course", desc: "Choose the course that suits your interests and career path. Our experts will guide you with the further procedures." },
    { num: "04", title: "Register For Admission", desc: "Complete the admission details and registration process to get enrolled in your dream course." }
  ];

  // FAQ Categories
  const faqCategories = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'internship', label: 'Screening & Labs' },
    { id: 'placements', label: 'Placement' },
    { id: 'fees', label: 'Fee' }
  ];

  // Exact 15 FAQs (PDF Pages 17-21)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. Which is the Best UI UX Design Course in Coimbatore?",
      a: "A good UI UX design course will comprise fundamentals of design, hands-on projects, industrial tools, and portfolio preparation. Upsera Academy conducts practical UI/UX design courses that enable one to develop skills in design."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. How long is the UI UX Design Course?",
      a: "The duration of the course depends upon the syllabus and training schedule. At Upsera Academy, the course consists of 1 month of training and 2 months of internship."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the fees for a UI UX Designer Course in Coimbatore?",
      a: "Course fees may depend upon the modules of training and duration. Please contact Upsera Academy for more information regarding current fee structure."
    },
    {
      id: 4,
      categories: ["all", "eligibility"],
      q: "4. Can I learn UI UX design without any knowledge of coding?",
      a: "Yes. Knowledge of coding is not necessary for learning the basics of UI/UX design."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who can enroll in UI UX Design Courses?",
      a: "Anyone who is a student, fresher, graduate, working professional, graphic designer or a career changer who wants to design websites and applications can take up this course."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. Which software/tools will I be taught while learning UI UX design?",
      a: "You can learn many design tools like Figma, Adobe Photoshop, Adobe Illustrator, and many others used in designing wireframes, prototypes and interfaces."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is UI UX design a good career option?",
      a: "Certainly. UI/UX designers find their place in IT companies, software development companies, start-ups, digital agencies, and product-based companies."
    },
    {
      id: 8,
      categories: ["all", "training"],
      q: "8. What is included in the UI UX Design Course Curriculum?",
      a: "Topics like UI design, UX design basics, user research, user persona, wireframes, prototypes, visual design, usability testing and responsive design."
    },
    {
      id: 9,
      categories: ["all", "internship", "training"],
      q: "9. Am I supposed to have practical project experience?",
      a: "Yes. The use of practical learning and projects helps students learn about real-life design requirements and improve their UI/UX design skills."
    },
    {
      id: 10,
      categories: ["all", "placements", "eligibility"],
      q: "10. Can freshers secure a job after undergoing a UI UX Design Course?",
      a: "Yes. Depending on their skillset and portfolio, freshers can apply for jobs like Junior UI Designer, UX Design Intern, UI/UX Designer & Web Designer."
    },
    {
      id: 11,
      categories: ["all", "training"],
      q: "11. Will I get a certificate at the end of the UI UX Design Course?",
      a: "Yes. Those who complete the course successfully will be issued a certificate by Upsera Academy."
    },
    {
      id: 12,
      categories: ["all", "eligibility", "training"],
      q: "12. Can I be a UI UX designer after undergoing a graphic design course?",
      a: "Yes. One can start learning about colors, typography and visual composition in graphic design. Further, one can study UX Research, wireframes, and Prototypes and become a UI/UX designer."
    },
    {
      id: 13,
      categories: ["all", "training"],
      q: "13. How is UI design different from UX design?",
      a: "UI design is concerned with the visual aspects of a website or app including colors, buttons, typography and layout. On the other hand, UX design deals with the entire experience of the user with the application."
    },
    {
      id: 14,
      categories: ["all", "eligibility"],
      q: "14. Am I required to have a design background to learn UI/UX designing?",
      a: "No. You are not required to have any design background to be able to learn UI/UX design. With proper training and practice, you can acquire the necessary skills."
    },
    {
      id: 15,
      categories: ["all", "eligibility"],
      q: "15. Can I join the UI UX Design Course in Coimbatore even before getting my degree certificate?",
      a: "Yes. You can join the course even before obtaining your degree certificate. Please contact Upsera Academy for more information."
    }
  ];

  const filteredFaqs = activeFaqCategory === 'all'
    ? faqs
    : faqs.filter(f => f.categories.includes(activeFaqCategory));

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

        {/* Hero Section (PDF Page 1) */}
        <section className="relative w-full pt-4 pb-14 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
              <Link to="/" className="hover:text-brand font-medium">Home</Link>
              <span>/</span>
              <Link to="/courses" className="hover:text-brand font-medium">Courses</Link>
              <span>/</span>
              <span className="text-brand font-bold">UI UX Designer Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light" />
                  <span>UI UX Designer Course in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Best UI UX Designer Course in Coimbatore &ndash; <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Master Modern Design</span> with AI Skills
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Design the Future. Create Experiences. Build Your Dream Career!
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Enroll in the UI UX Design Course in Coimbatore at Upsera Academy &amp; get ready to design user-friendly websites and applications for users. Develop professional skills in Figma, UI design, UX research, wireframing, prototyping, design systems, and also other AI-based design techniques. Get hands-on experience, create a portfolio, and master the skills required to become a UI/UX Designer.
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

              {/* Right Column: Clean UI/UX Studio Showcase (PDF Skills Only) */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-white border-2 border-slate-200/90 shadow-2xl flex flex-col group">
                  <div className="bg-gradient-to-r from-[#262262] to-[#36308a] px-5 py-3 flex items-center justify-between text-white">
                    <span className="text-xs font-bold tracking-wide">UI/UX Design &amp; AI Tools</span>
                    <span className="text-[10px] font-semibold text-indigo-100">Coimbatore</span>
                  </div>

                  {/* Hero Photography Frame */}
                  <div className="relative overflow-hidden aspect-[16/11] bg-slate-100">
                    <img
                      src={uiuxHeroImg}
                      alt="UI UX Designer Course in Coimbatore at Upsera Academy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                  </div>

                  {/* PDF Core Pillars Footer */}
                  <div className="bg-white p-4 sm:p-5 text-left">
                    <div className="text-[11px] text-gray-500 font-semibold mb-3">
                      1 Month Training + 2 Months Real Project Internship
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-gray-700">
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Figma &amp; Design Systems</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>UI Design &amp; UX Research</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Wireframing &amp; Prototyping</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>AI-Based Design Tools</span>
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
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
                Highlight
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Our Learning Approach
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                At Upsera Academy, we follow a 30% theory | 70% practical learning model, combining one month (1) of focused training with two months (2) of internship experience. This enables our learners to achieve good knowledge in their subject areas, gain hands-on experience, perform various assignments &amp; get exposure to the industry.
              </p>
            </div>

            {/* 4 Pillars Grid (PDF Page 2 Highlight) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">30%</div>
                <div className="text-xs font-bold text-gray-800">Theory</div>
                <div className="text-[11px] text-gray-500 mt-1">UI/UX design principles &amp; UX research</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Practical</div>
                <div className="text-[11px] text-gray-500 mt-1">Wireframes, prototypes &amp; portfolio tasks</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Training</div>
                <div className="text-[11px] text-gray-500 mt-1">Figma, visual design &amp; AI design tools</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Real Project Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Hands-on assignments &amp; industry exposure</div>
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

        {/* Section: What Is UI/UX Design? (PDF Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Design Fundamentals
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
                What Is UI/UX Design?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-4">
                UI/UX Design refers to the designing of visually attractive and user-friendly digital interfaces such as websites, mobile applications, and other forms of digital media. While UI (User Interface) refers to the visual aspects such as layout, color, typography, buttons, and icons among others, UX (User Experience) focuses on the usability and interactions.
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                There are various software programs that UI/UX designers use to come up with interactive digital designs such as Figma, Adobe XD, and artificial intelligence-driven design tools.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Palette size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">UI (User Interface)</div>
                  <div className="text-[11px] text-gray-500 font-medium">Layout, color, typography, buttons, and icons</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <MousePointerClick size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">UX (User Experience)</div>
                  <div className="text-[11px] text-gray-500 font-medium">Usability, user journeys, and interactions</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-light text-white flex items-center justify-center shrink-0">
                  <Sparkles size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Interactive Design Tools</div>
                  <div className="text-[11px] text-gray-500 font-medium">Figma, Adobe XD, and AI-driven design tools</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of UI/UX Design (Strictly from PDF Pages 3-4) */}
        <section className="mb-24 scroll-mt-20" id="types-of-uiux">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Types of UI/UX Design
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              There are various types of design processes involved in UI/UX Design which assist in making effective, attractive and user-friendly digital products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {uiuxTypes.map((item) => {
              const IconU = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center">
                        <IconU size={18} />
                      </div>
                      <span className="text-xs font-black text-brand bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-md">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-gray-900 mb-2">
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

        {/* Section: Career Opportunities & Popular Career Roles (Strictly from PDF Page 5) */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Popular Career Roles
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Career Opportunities After Completing a UI UX Design Course in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                A UI UX Designer Course in Coimbatore helps the learners in User Interface Design, User Experience Research, Wireframing, Prototyping, Responsive Design, and AI-driven Design Tools. Once the learners complete the course, they can look for various career prospects in the IT industry, web designing, mobile app designing, and other digital sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {popularRoles.map((roleTitle, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-brand/40 hover:shadow-sm transition-all flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 text-brand font-black text-xs flex items-center justify-center shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                    {roleTitle}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Outcomes of the Course (PDF Pages 5-6) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-indigo-950 via-brand to-[#15123d] text-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-white/10">
            <span className="text-[11px] font-black tracking-widest text-indigo-300 uppercase bg-white/10 px-3 py-1 rounded-full">
              Course Outcomes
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

        {/* Section: Why Learn at Upsera Academy + Course Overview (PDF Pages 6-7) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for a UI UX Design Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy provides UI UX Design Training at Coimbatore that teaches students to gain creative and technical design skills. This course enables students to learn about tools like Figma, Adobe XD, and even design software that uses artificial intelligence. The course will provide you with practical information related to the design of UI and UX.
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
                UI UX Design Course in Coimbatore is structured in such a way that the students can learn the essential skills to create modern digital designs. With the help of this course, the students would be able to learn the working knowledge of tools like Figma, Adobe XD, and other AI-powered design tools and become professional UI/UX Designers.
              </p>
              <p>
                UI design, UX research, wireframing, prototyping, interaction design, responsive design, and user-centered design would be taught.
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

        {/* Section: UI/UX Design Tools & Technologies You Will Master (PDF Pages 11-12 - Dual-Row Marquee) */}
        <section className="mb-24 scroll-mt-20" id="tools-technologies">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
                <Sparkles size={14} className="text-brand-light" />
                <span>Industry Stack &amp; AI Suites</span>
              </div>
              <div className="flex flex-col items-center mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                  UI/UX Design Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Master UI/UX design &amp; prototyping software, wireframing &amp; UX research platforms, graphic &amp; visual design tools, AI tools, and website design systems.
              </p>
            </div>

            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: UI/UX Design, Wireframing, Research & Visual Tools */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...uiuxCoreTools, ...uiuxCoreTools].map((tool, idx) => (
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
                      <span className="ml-2 text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 shrink-0">
                        {tool.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: AI Tools & Website Design Platforms */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...uiuxAiAndWebTools, ...uiuxAiAndWebTools].map((tool, idx) => (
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

        {/* Section: Students Review (PDF Pages 12-14 - Standardized 3-Col Digital Marketing Style) */}
        <section className="mb-24 scroll-mt-20" id="reviews">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                Students Review
              </h2>
              <img src={underlineImg} alt="underline" className="w-[150px] mt-1.5 object-contain" />
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-3 font-medium">
              Read authentic feedback from UI/UX design learners at Upsera Academy across Coimbatore, Tiruppur, Madurai, and Salem.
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

        {/* Section: Course Highlights (PDF Pages 14-15) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Highlights
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              UI UX Designer Course in Coimbatore &ndash; Highlights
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

        {/* Section: Placement Support & Career Guidance (PDF Page 15) */}
        <section className="mb-24 scroll-mt-20" id="placement-support">
          <div className="bg-gradient-to-br from-white via-indigo-50/20 to-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-10">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Career Guidance
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Placement Support &amp; Career Guidance
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                After successfully completing the UI UX Designer Course in Coimbatore at Upsera Academy, we support the students in preparing themselves for the career opportunities available to them through placement assistance, interview preparation, and guidance. Our aim is to guide the learners in taking that all important step towards their profession.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {placementSteps.map((st) => (
                <div
                  key={st.step}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs hover:shadow-md transition flex items-center gap-4"
                >
                  <div className="text-xs font-black text-brand bg-indigo-50 px-3 py-1.5 rounded-lg shrink-0">
                    {st.step}
                  </div>
                  <h3 className="text-base font-black text-gray-900">
                    {st.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Who Can Join (PDF Page 16) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              No Prior UI/UX Knowledge Required
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This UI UX Designer Course?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The UI/UX Design Course offered by Upsera Academy is ideal for learners, designers who are just starting out, graduates, and creatives who are interested in UI/UX design for their websites and mobile applications. This course does not need any prior knowledge of UI/UX design.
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
                  <h3 className="text-xs sm:text-sm font-black text-gray-900">
                    {w.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Certification (PDF Page 16 - Standardized Upsera Digital Marketing Style) */}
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and UI/UX design skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and also prove your capability in dealing with practical design situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to get into the UI/UX design industry.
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
                    <div className="text-sm font-black text-gray-900">UI UX Designer &amp; AI Design Skills</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering Figma, UX Research, Wireframing, Prototyping, Design Systems &amp; AI Tools</div>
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

        {/* Section: How to Get Started at Upsera Academy (PDF Page 17) */}
        <section className="mb-24 scroll-mt-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Upsera Academy Getting Started Guide
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-2">
              How to Get Started at Upsera Academy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {gettingStartedSteps.map((step) => (
              <div key={step.num} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
                <div className="text-2xl font-black text-brand mb-3">{step.num}</div>
                <h3 className="text-base font-black text-gray-900 mb-2">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: FAQs (PDF Pages 17-21 - Kraftshala 2-Column Clean Architecture) */}
        <section className="mb-24 scroll-mt-20" id="faqs">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                FAQs
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Frequently Asked Questions regarding UI UX Designer Course in Coimbatore at Upsera Academy.
            </p>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-start">
              
              {/* Left Column: Vertical Category Sidebar */}
              <div className="w-full md:w-56 lg:w-64 shrink-0">
                <div className="flex md:hidden overflow-x-auto no-scrollbar gap-2 pb-2 mb-4 border-b border-slate-200">
                  {faqCategories.map(cat => {
                    const isActive = activeFaqCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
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

                <div className="hidden md:flex flex-col w-full">
                  {faqCategories.map(cat => {
                    const isActive = activeFaqCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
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
                            type="button"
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
                <span>Have questions regarding syllabus, timings, or course fee structure?</span>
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
                  <span>Course Enquiry</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  UI UX Designer <br />
                  <span className="text-indigo-300">Course in Coimbatore</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our Upsera Academy team in Coimbatore to get details about the UI/UX design syllabus, training schedule, practical projects, internship, and fee structure.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>30% Theory · 70% Practical Training</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>1 Month Training + 2 Months Real Project Internship</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Figma, Adobe XD &amp; AI-Powered UI/UX Design</span>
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
                  Enquire for UI UX Designer Course
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-5">
                  Fill in your details and our team will contact you with complete course information.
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
                      placeholder="Enter your name"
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
                        placeholder="Enter phone number"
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
                        placeholder="Enter email address"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Preferred Batch Mode
                    </label>
                    <select
                      name="mode"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    >
                      <option value="Classroom Training (Coimbatore Campus)">Classroom Training (Coimbatore Campus)</option>
                      <option value="Online Training">Online Training</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Questions / Notes (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Ask about UI/UX syllabus, batch timings, internship, or fees..."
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
                      <span className="text-indigo-200">Application Submitted! We will contact you soon.</span>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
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

export default UiUxCourse;
