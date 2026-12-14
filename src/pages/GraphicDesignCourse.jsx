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
  Palette,
  BookOpen,
  Share2,
  Type,
  Image
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import graphicDesignHeroImg from '../assets/graphic-design-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function GraphicDesignCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    document.title = "Graphic Design Course in Coimbatore";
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
    formData.append("course", "Graphic Design Course in Coimbatore");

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

  // Exact 6 Types of Graphic Design (PDF Pages 3-4)
  const graphicDesignTypes = [
    {
      num: "01",
      title: "Logo Design & Branding",
      icon: PenTool,
      desc: "Get to know how to design a special logo, branding elements, color palettes, and visual identity to help a business establish its strong image."
    },
    {
      num: "02",
      title: "Print & Publication Design",
      icon: BookOpen,
      desc: "Acquire skills in designing quality brochures, flyers, business cards, magazines, posters, banners, and other print products with the help of creative design."
    },
    {
      num: "03",
      title: "Social Media & Digital Graphic Design",
      icon: Share2,
      desc: "Create appealing posts for social media, digital ads, banners for websites, YouTube thumbnails, and other marketing visuals."
    },
    {
      num: "04",
      title: "Typography & Layout Design",
      icon: Type,
      desc: "Study techniques of font usage, text placement, spacing, alignment, and layout designing that can help you make professional graphic designs."
    },
    {
      num: "05",
      title: "Illustration and Image Editing",
      icon: Image,
      desc: "Experiment with illustrations, editing photos, modifying images, backgrounds & more through digital graphics design software."
    },
    {
      num: "06",
      title: "AI-Assisted Graphic Design and Projects",
      icon: Sparkles,
      desc: "Develop skills in using AI-assisted design tools and professional graphic design software to build your portfolio through creating various real-world projects such as logos, brand identity, packaging designs, advertisements & social media graphics."
    }
  ];

  // Exact 10 Popular Career Roles (PDF Pages 4-5)
  const popularRoles = [
    "Graphic Designer",
    "Logo Designer",
    "Brand Identity Designer",
    "Digital Graphic Designer",
    "Social Media Designer",
    "Creative Designer",
    "Visual Communication Designer",
    "Packaging Designer",
    "Advertising Designer",
    "Freelance Graphic Designer"
  ];

  // Exact 6 Outcomes of the Course (PDF Page 5)
  const courseOutcomes = [
    { num: "01", text: "Gain strong knowledge in graphic design theory, creative concepts, and industry tools." },
    { num: "02", text: "Acquire hands-on experience in the use of Photoshop, Illustrator, InDesign, and artificial intelligence design tools." },
    { num: "03", text: "Master the creation of logos, branding, typography, image manipulation, and digital illustration." },
    { num: "04", text: "Produce professional-level graphic design for ads, social media posts, packaging, and printing." },
    { num: "05", text: "Engage in real-world graphic design projects and create an outstanding creative portfolio." },
    { num: "06", text: "Master the creative and technical skills required to become a Graphic Designer." }
  ];

  // Exact 7 Why Choose Us Points (PDF Page 6)
  const whyChooseUs = [
    { title: "Practical Training", metric: "70% Practical", icon: Zap, desc: "70% practical training." },
    { title: "Expert Trainers", metric: "Experts", icon: Users, desc: "Train with expert trainers." },
    { title: "Latest Curriculum", metric: "Updated", icon: Sparkles, desc: "Learn the latest tools of Graphic Design." },
    { title: "Internships", metric: "Practical", icon: Briefcase, desc: "Gain practical experience." },
    { title: "Job Guidance", metric: "Career", icon: Compass, desc: "Receive guidance for your career." },
    { title: "Fees", metric: "Reasonable", icon: CheckCircle2, desc: "Reasonable fee structure." },
    { title: "Certifications", metric: "Certified", icon: Award, desc: "Get certified through our courses." }
  ];

  // Exact 9 Course Modules (PDF Pages 7-11)
  const courseModules = [
    {
      num: "01",
      title: "Introduction to Graphic Design",
      badge: "Module 01",
      topics: [
        "Introduction to Graphic Design",
        "Understanding Graphic Design Principles",
        "Elements of Design",
        "Types of Graphic Design",
        "Understanding Colours and Typography",
        "Visual Communication Fundamentals",
        "Layout and Composition",
        "Understanding Shapes, Lines and Textures",
        "Design Thinking and Creative Concepts",
        "Introduction to Graphic Design Software"
      ]
    },
    {
      num: "02",
      title: "Design Fundamentals & Colour Theory",
      badge: "Module 02",
      topics: [
        "Principles of Visual Design",
        "Colour Theory and Colour Psychology",
        "Colour Combinations and Schemes",
        "Typography and Font Pairing",
        "Visual Hierarchy",
        "Alignment, Balance and Contrast",
        "Grids and Layout Systems",
        "Spacing and Proportion",
        "Understanding Branding and Visual Identity",
        "Creating Effective Design Compositions"
      ]
    },
    {
      num: "03",
      title: "Adobe Photoshop – Image Editing & Manipulation",
      badge: "Module 03",
      topics: [
        "Introduction to Adobe Photoshop",
        "Understanding the Photoshop Workspace",
        "Working with Layers and Masks",
        "Image Cropping and Resizing",
        "Selection Tools and Techniques",
        "Photo Retouching and Restoration",
        "Background Removal and Replacement",
        "Colour Correction and Image Enhancement",
        "Photo Manipulation and Compositing",
        "Creating Social Media Designs",
        "Poster and Banner Design",
        "Exporting Images for Digital Platforms"
      ]
    },
    {
      num: "04",
      title: "Adobe Illustrator – Vector Graphic Design",
      badge: "Module 04",
      topics: [
        "Introduction to Adobe Illustrator",
        "Understanding the Illustrator Workspace",
        "Working with Shapes and Paths",
        "Pen Tool and Drawing Techniques",
        "Creating Vector Illustrations",
        "Logo Design Fundamentals",
        "Typography and Text Effects",
        "Working with Colours and Gradients",
        "Icon and Illustration Design",
        "Creating Infographics",
        "Business Card and Brochure Design",
        "Vector Artwork and Exporting"
      ]
    },
    {
      num: "05",
      title: "Adobe InDesign – Print & Publication Design",
      badge: "Module 05",
      topics: [
        "Introduction to Adobe InDesign",
        "Understanding the InDesign Workspace",
        "Page Layout and Document Setup",
        "Working with Text and Images",
        "Master Pages and Layout Grids",
        "Typography and Paragraph Formatting",
        "Magazine and Newspaper Design",
        "Brochure and Catalogue Design",
        "Book and Magazine Layout",
        "Print Preparation and Bleed Settings",
        "Exporting Print-Ready PDF Files"
      ]
    },
    {
      num: "06",
      title: "Branding & Visual Identity Design",
      badge: "Module 06",
      topics: [
        "Introduction to Brand Identity",
        "Understanding Brand Guidelines",
        "Logo Design and Variations",
        "Brand Colour Palette Development",
        "Typography for Branding",
        "Business Card Design",
        "Letterhead and Envelope Design",
        "Brand Stationery Design",
        "Packaging Design Fundamentals",
        "Social Media Brand Identity",
        "Creating Brand Guidelines"
      ]
    },
    {
      num: "07",
      title: "Digital & Social Media Graphic Design",
      badge: "Module 07",
      topics: [
        "Introduction to Digital Graphic Design",
        "Instagram Post and Story Design",
        "Facebook Post and Advertisement Design",
        "YouTube Thumbnail Design",
        "Social Media Banner Design",
        "Digital Marketing Creatives",
        "Website Banner and Web Graphics",
        "Promotional Poster Design",
        "Advertisement and Campaign Creatives",
        "Event and Festival Poster Design",
        "Designing for Different Social Media Platforms"
      ]
    },
    {
      num: "08",
      title: "AI-Powered Graphic Design",
      badge: "Module 08",
      topics: [
        "Introduction to AI in Graphic Design",
        "AI-Powered Design Tools",
        "AI Image Generation",
        "Prompt Engineering for Graphic Design",
        "AI Background Removal and Editing",
        "AI-Assisted Image Enhancement",
        "AI Logo and Creative Concept Generation",
        "AI Tools for Typography and Layout",
        "AI-Based Design Workflows",
        "Combining AI Tools with Photoshop and Illustrator"
      ]
    },
    {
      num: "09",
      title: "Portfolio Development & Live Projects",
      badge: "Module 09",
      topics: [
        "Logo Design Project",
        "Brand Identity Design Project",
        "Social Media Creative Design",
        "Poster and Advertisement Design",
        "Brochure and Catalogue Design",
        "Packaging Design Project",
        "Business Branding Project",
        "Digital Marketing Creative Project",
        "Real-Time Client-Based Design Projects",
        "Creating a Professional Design Portfolio",
        "Portfolio Presentation and Review",
        "Final Graphic Design Project"
      ]
    }
  ];

  // Exact PDF Tools & Technologies (Pages 11-12)
  const graphicCoreTools = [
    { name: "Adobe Photoshop", role: "Image Editing & Manipulation", badge: "SOFTWARE", icon: "Ps" },
    { name: "Adobe Illustrator", role: "Vector Graphic & Branding Design", badge: "SOFTWARE", icon: "Ai" },
    { name: "Adobe InDesign", role: "Print & Publication Design", badge: "SOFTWARE", icon: "Id" },
    { name: "CorelDRAW", role: "Vector Graphic Design Software", badge: "SOFTWARE", icon: "Cd" },
    { name: "Affinity Designer", role: "Creative & Vector Design", badge: "SOFTWARE", icon: "Af" },
    { name: "Adobe Fresco", role: "Digital Illustration Tool", badge: "ILLUSTRATION", icon: "Fr" },
    { name: "Procreate", role: "Digital Illustration Software", badge: "ILLUSTRATION", icon: "Pr" },
    { name: "Canva", role: "Social Media & Creative Design", badge: "ILLUSTRATION", icon: "Cn" },
    { name: "Krita", role: "Digital Painting & Illustration", badge: "ILLUSTRATION", icon: "Kr" },
    { name: "Blender", role: "3D & Creative Design Tool", badge: "ILLUSTRATION", icon: "Bl" },
    { name: "Google Fonts", role: "Typography Resource", badge: "TYPOGRAPHY", icon: "Gf" },
    { name: "FontBase", role: "Font Management Tool", badge: "TYPOGRAPHY", icon: "Fb" },
    { name: "Adobe Fonts", role: "Branding & Typography Library", badge: "TYPOGRAPHY", icon: "Tf" }
  ];

  const graphicAiAndPhotoTools = [
    { name: "Adobe Firefly", role: "AI Tool for Graphic Design", badge: "AI TOOL", icon: "🔥" },
    { name: "ChatGPT", role: "AI Creative Concept Ideation", badge: "AI TOOL", icon: "💡" },
    { name: "Midjourney", role: "AI Image Generation", badge: "AI TOOL", icon: "✨" },
    { name: "Ideogram", role: "AI Typography & Image Tool", badge: "AI TOOL", icon: "🔤" },
    { name: "Canva Magic Studio", role: "AI-Assisted Design Tools", badge: "AI TOOL", icon: "🎨" },
    { name: "Leonardo AI", role: "AI Visual Asset Generation", badge: "AI TOOL", icon: "🖼" },
    { name: "Adobe Lightroom", role: "Photo Editing & Colour Enhancement", badge: "PHOTO", icon: "Lr" },
    { name: "Remove.bg", role: "AI Background Removal", badge: "PHOTO", icon: "Bg" },
    { name: "Topaz Photo AI", role: "Image Enhancement Tool", badge: "PHOTO", icon: "Tp" },
    { name: "Pixlr", role: "Photo Editing Tool", badge: "PHOTO", icon: "Px" },
    { name: "Freepik", role: "Design & Creative Resources", badge: "RESOURCE", icon: "Fp" },
    { name: "Behance", role: "Creative Portfolio Platform", badge: "PORTFOLIO", icon: "Be" },
    { name: "Dribbble", role: "Design Showcase Platform", badge: "PORTFOLIO", icon: "Dr" },
    { name: "Pexels & Pixabay", role: "Stock Photos & Resources", badge: "RESOURCE", icon: "Px" }
  ];

  // Exact 5 Student Reviews (PDF Pages 12-14)
  const studentReviews = [
    {
      name: "Harish",
      location: "Coimbatore",
      review: "Upsera Academy helped me improve my graphic design skills and prepare for job opportunities. The trainer guided me in Photoshop, Illustrator, branding, and portfolio development. I also received support with resume preparation and interview practice through the placement guidance. The practical training gave me more confidence to attend graphic designer interviews."
    },
    {
      name: "Priya",
      location: "Coimbatore",
      review: "I had a great learning experience at Upsera Academy. The Graphic Design courses in Coimbatore followed a 70% practical and 30% theory approach, which helped me understand design concepts through hands-on projects. The one-month training covered Photoshop, Illustrator, branding, and creative design, followed by a two-month internship that gave me valuable practical exposure. The trainer provided continuous guidance and helped me improve my portfolio and job readiness."
    },
    {
      name: "Kavin",
      location: "Erode",
      review: "I joined Upsera Academy as a beginner, and the course helped me understand graphic design step by step. The trainer provided individual guidance during practical sessions. The flexible class timings made it easier for me to attend regularly and complete my assignments."
    },
    {
      name: "Divya",
      location: "Salem",
      review: "Before joining the course, I had limited knowledge of professional graphic design software. The practical training helped me improve my Photoshop and Illustrator skills. I also learned about AI design tools and how they can support creative work."
    },
    {
      name: "Sanjay",
      location: "Pollachi",
      review: "My learning journey at Upsera Academy was very useful. The course covered logo design, brand identity, packaging, and digital advertisements. The trainer gave proper feedback on my designs, and the practical assignments helped me understand how graphic design works in real-world projects."
    }
  ];

  // Exact 6 Course Highlights (PDF Pages 14-15)
  const courseHighlights = [
    { num: "01", title: "Practical Projects Based Learning", desc: "Learn to work on practical assignments and projects to design professional logos, brochures, posters, branding, social media design, etc." },
    { num: "02", title: "Professional Graphic Design Training Program", desc: "Experience professional training on designing using software such as Adobe Photoshop, Illustrator, InDesign, Image Editing, Typography, Branding and Digital Illustration." },
    { num: "03", title: "AI Graphic Designing", desc: "Learn about the concept of AI powered graphic design and how to use AI tools for developing innovative ideas, editing images, visual concepts, etc." },
    { num: "04", title: "Learn From Industry Experts", desc: "Enhance your creativity skills through expert training from industry experts through interactive training sessions." },
    { num: "05", title: "Industry Exposure & Internship Programs", desc: "Gain exposure to professional design workflow through practical assignment, industry based projects and internships." },
    { num: "06", title: "Career Advancement & Portfolios", desc: "Build a portfolio as a graphic designer, enhance your creative thinking skills & acquire the necessary skills for pursuing a career in graphic design." }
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

  // Exact 15 FAQs (PDF Pages 17-20)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. What is the Best Graphic Design Course in Coimbatore?",
      a: "The best graphic design course should cover all basic graphic designing concepts, training and industry tools along with practical projects. Students learn professional graphic designing with practical graphic designing training at Upsera Academy."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. What is the Duration of Graphic Design Course?",
      a: "Duration varies with syllabus and training period. The graphic design course offered at Upsera Academy has 1 month of training and then 2 months of internship."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the Fees for Graphic Designing Courses in Coimbatore?",
      a: "The graphic design course fees will differ according to the course module and duration. Get the latest course fee information from Upsera Academy."
    },
    {
      id: 4,
      categories: ["all", "eligibility"],
      q: "4. Is there any need for previous experience for graphic design courses?",
      a: "No. There is no requirement of prior knowledge of design before joining the graphic design course. Beginners can start learning graphic design from scratch."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who can enroll in a Graphic Design Course?",
      a: "Those who wish to learn about designing graphics can enrol in this course. Freshers, students, graduates and working professionals can join this course."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. Which software can I learn while pursuing a graphic design training course?",
      a: "There are many software that you can learn during this course which includes software like Adobe Photoshop, Adobe Illustrator, Adobe InDesign and Canva."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is graphic design a good career choice in Coimbatore?",
      a: "Yes, because there are many job prospects for graphic designers in advertising agencies, digital marketing companies, printing industries, media houses, design studios and IT companies."
    },
    {
      id: 8,
      categories: ["all", "training"],
      q: "8. What are the subjects taught in a Graphic Designing Course?",
      a: "Subjects like design fundamentals, colour theory, typography, photo editing, logo designing, branding, illustration, social media graphics, print design, etc., are part of this course."
    },
    {
      id: 9,
      categories: ["all", "internship", "training"],
      q: "9. Do I get to work on live projects in the Graphic Designing Course?",
      a: "Yes. The practical assignments and projects help you get hands-on practice in designing logos, posters, brochures, social media graphics, and other creative works."
    },
    {
      id: 10,
      categories: ["all", "placements", "eligibility"],
      q: "10. Are there any job opportunities for freshers after the completion of the Graphic Design Course in Coimbatore?",
      a: "Yes. Freshers can apply for job profiles like Junior Graphic Designer, Visual Designer, Creative Designer, Social Media Designer, and Logo Designer, among others, depending on your skills and portfolio."
    },
    {
      id: 11,
      categories: ["all", "training"],
      q: "11. Will I get a certificate after the completion of the course?",
      a: "Yes. Students successfully completing the course will be provided with certificates from Upsera Academy."
    },
    {
      id: 12,
      categories: ["all", "placements"],
      q: "12. Will I be able to practice as a freelance graphic designer after completing the course?",
      a: "Yes. You can offer yourself as a freelancer providing services like designing logos, identities of brands, designs of social media posts, brochures, posters and other marketing materials."
    },
    {
      id: 13,
      categories: ["all", "eligibility"],
      q: "13. Do I need to have the ability to draw to learn graphic design?",
      a: "No. Drawing abilities are not necessary to learn graphic design. You can acquire creative abilities through design software and practices."
    },
    {
      id: 14,
      categories: ["all", "training"],
      q: "14. How do graphic design and UI/UX design differ from each other?",
      a: "Graphic design deals with the process of making visual designs like logos, posters, brochures, advertisements and others. UI/UX design deals with designing user-friendly websites and applications by enhancing the looks of the sites and user experience."
    },
    {
      id: 15,
      categories: ["all", "eligibility"],
      q: "15. Is it possible to attend the Graphic Design Course prior to getting the degree certificate?",
      a: "Yes. It is possible to attend the course even before you get your degree certificate. For more information contact Upsera Academy."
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
              <span className="text-brand font-bold">Graphic Design Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light" />
                  <span>Graphic Design Course in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Graphic Design Course in Coimbatore &ndash; <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Master Creative Design</span> with AI Skills
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Think Creatively. Design Boldly. Turn Your Ideas into a Career!
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Join the Graphic Design courses in Coimbatore with Upsera Academy and learn to design amazing images for companies and digital platforms. Get familiar with Adobe Photoshop, Illustrator, InDesign, AI, design software, and design principles including logo designing, branding, typography, digital illustration, poster design, and social media design. Get practical exposure through projects, make your portfolio and acquire all the required skills to become a Graphic Designer.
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

              {/* Right Column: Clean Graphic Design Studio Showcase (PDF Skills Only) */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-white border-2 border-slate-200/90 shadow-2xl flex flex-col group">
                  <div className="bg-gradient-to-r from-[#262262] to-[#36308a] px-5 py-3 flex items-center justify-between text-white">
                    <span className="text-xs font-bold tracking-wide">Graphic Design &amp; AI Skills</span>
                    <span className="text-[10px] font-semibold text-indigo-100">Coimbatore</span>
                  </div>

                  {/* Hero Photography Frame */}
                  <div className="relative overflow-hidden aspect-[16/11] bg-slate-100">
                    <img
                      src={graphicDesignHeroImg}
                      alt="Graphic Design Course in Coimbatore at Upsera Academy"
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
                        <span>Adobe Photoshop</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Adobe Illustrator</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>Adobe InDesign</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <CheckCircle2 size={13} className="text-brand shrink-0" />
                        <span>AI Design Tools</span>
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

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">30%</div>
                <div className="text-xs font-bold text-gray-800">Theory</div>
                <div className="text-[11px] text-gray-500 mt-1">Design principles &amp; colour theory</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Practical</div>
                <div className="text-[11px] text-gray-500 mt-1">Logos, branding &amp; print assignments</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Training</div>
                <div className="text-[11px] text-gray-500 mt-1">Photoshop, Illustrator, InDesign &amp; AI</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Real Project Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Hands-on exposure &amp; portfolio work</div>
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

        {/* Section: What Is Graphic Design? (PDF Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Visual Communication
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
                What Is Graphic Design?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-4">
                Graphic Design is an art form that focuses on developing beautiful designs for expressing messages, ideas, or brand identities. This field comprises the use of colors, images, typefaces, graphics, and other elements in order to make beautiful visuals for various companies and digital media.
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                The creation of designs in graphic designing is done using professional software such as Photoshop, Illustrator, and InDesign.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Palette size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Colors, Images &amp; Typefaces</div>
                  <div className="text-[11px] text-gray-500 font-medium">Expressing messages, ideas &amp; brand identities</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Layers size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Companies &amp; Digital Media</div>
                  <div className="text-[11px] text-gray-500 font-medium">Print, branding &amp; digital visual assets</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-light text-white flex items-center justify-center shrink-0">
                  <PenTool size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Professional Design Software</div>
                  <div className="text-[11px] text-gray-500 font-medium">Photoshop, Illustrator &amp; InDesign</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of Graphic Design (Strictly from PDF Pages 3-4) */}
        <section className="mb-24 scroll-mt-20" id="types-of-graphic-design">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Types of Graphic Design
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              Graphic Design includes various creative design categories that help businesses communicate their ideas through effective visual content.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {graphicDesignTypes.map((item) => {
              const IconG = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center">
                        <IconG size={18} />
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

        {/* Section: Career Opportunities & Popular Career Roles (Strictly from PDF Pages 4-5) */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Popular Career Roles
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Career Opportunities After Completing a Graphic Design Courses in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                Graphic Design Course in Coimbatore enables learners to gain knowledge in visual communication, logo design, brand identity, typography, digital illustration, image manipulation, and AI-assisted design software. Upon completion of the course, students have a chance to pursue career options in fields like advertising, digital marketing, media, publishing, and branding.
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

        {/* Section: Outcomes of the Course (PDF Page 5) */}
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

        {/* Section: Why Learn at Upsera Academy + Course Overview (PDF Page 6) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for a Graphic Design Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy is the best place for Professional Graphic Design Courses in Coimbatore and provides learning in creating creative and technical designs to the students. Acquire knowledge in tools such as Adobe Photoshop, Illustrator, InDesign, and AI design software that is used by professionals today.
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
                The Graphic Design Course in Coimbatore will provide students with opportunities to gain the required creative skills for designing professional visual designs. This program enables students to learn the technical knowledge of industry-standard software such as Adobe Photoshop, Illustrator, InDesign, and artificial intelligence design software and emerge as professional Graphic Designers.
              </p>
              <p>
                Topics covered in the program include logo designing, brand identity, typography, image editing, digital illustration, print design, social media visuals, and visual communication.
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

        {/* Section: Graphic Design Tools & Technologies You Will Master (PDF Pages 11-12 - Dual-Row Marquee) */}
        <section className="mb-24 scroll-mt-20" id="tools-technologies">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
                <Sparkles size={14} className="text-brand-light" />
                <span>Industry Stack &amp; AI Suites</span>
              </div>
              <div className="flex flex-col items-center mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                  Graphic Design Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Master professional graphic design software, digital illustration &amp; typography tools, AI tools, photo editing software, and creative resources.
              </p>
            </div>

            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: Graphic Design, Illustration & Typography */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...graphicCoreTools, ...graphicCoreTools].map((tool, idx) => (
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

              {/* Row 2: AI Tools, Photo Editing & Creative Resources */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...graphicAiAndPhotoTools, ...graphicAiAndPhotoTools].map((tool, idx) => (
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

        {/* Section: Students Review (PDF Pages 12-14 - Standardized 3-Col Style) */}
        <section className="mb-24 scroll-mt-20" id="reviews">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                Students Review
              </h2>
              <img src={underlineImg} alt="underline" className="w-[150px] mt-1.5 object-contain" />
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-3 font-medium">
              Read authentic feedback from Graphic Design learners across Coimbatore, Erode, Salem, and Pollachi at Upsera Academy.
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
              Graphic Design Courses in Coimbatore &ndash; Highlights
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
                After successfully completing the Graphic Design Course in Coimbatore at Upsera Academy, we support the students in preparing themselves for the career opportunities available to them through placement assistance, interview preparation, and guidance. Our aim is to guide the learners in taking that all important step towards their profession.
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
              No Prior Knowledge Required
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This Graphic Design Course?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The Graphic Design Course at Upsera Academy is best suited for those who are interested in designing logos, brands, ads, and other creative designs. The course does not require any prior knowledge of graphic design; hence it is very suitable for students, beginners, and graduates.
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and graphic design skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and also prove your capability in dealing with practical design situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to get into the graphic design industry.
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
                    <div className="text-sm font-black text-gray-900">Graphic Design &amp; AI Creative Skills</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering Photoshop, Illustrator, InDesign, Branding, Print &amp; AI Design Tools</div>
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

        {/* Section: FAQs (PDF Pages 17-20 - Kraftshala 2-Column Clean Architecture) */}
        <section className="mb-24 scroll-mt-20" id="faqs">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                FAQs
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Frequently Asked Questions regarding Graphic Design Course in Coimbatore at Upsera Academy.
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
                  Graphic Design <br />
                  <span className="text-indigo-300">Course in Coimbatore</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our Upsera Academy team in Coimbatore to get details about the graphic design syllabus, training schedule, practical projects, internship, and fee structure.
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
                    <span>Adobe Photoshop, Illustrator, InDesign &amp; AI Skills</span>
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
                  Enquire for Graphic Design Course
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
                      placeholder="Ask about graphic design syllabus, batch timings, internship, or fees..."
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

export default GraphicDesignCourse;
