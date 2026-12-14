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
  Globe,
  MapPin,
  Code2,
  Cpu,
  Database,
  Terminal,
  ShieldCheck,
  Rocket,
  Smartphone,
  Tablet,
  Bug,
  Wifi,
  BatteryCharging,
  Download,
  Palette,
  Play,
  Store
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import appDevHeroImg from '../assets/app-dev-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function AppDevelopmentCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');

  // Interactive Course-Specific States
  const [heroBuildTarget, setHeroBuildTarget] = useState('kotlin'); // 'kotlin' | 'flutter'
  const [activeAppTypeIdx, setActiveAppTypeIdx] = useState(0);
  const [emulatorScreen, setEmulatorScreen] = useState('home'); // 'home' | 'cart' | 'sync'
  const [emulatorDarkMode, setEmulatorDarkMode] = useState(false);
  const [activeCareerFilter, setActiveCareerFilter] = useState('all');

  useEffect(() => {
    document.title = "App Development Course in Coimbatore";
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
    formData.append("course", "App Development Course in Coimbatore");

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

  // 5 Types of App Development (PDF Pages 3-4)
  const appTypes = [
    {
      num: "01",
      title: "Native App Development",
      shortTitle: "Native Android & iOS",
      icon: Smartphone,
      tech: ["Kotlin", "Java", "Swift", "Android Studio"],
      advantage: "Maximum hardware performance, zero-lag animations & direct camera/GPS/sensor access.",
      previewAppName: "Coimbatore Pay Native",
      previewTag: "Kotlin · Jetpack Compose",
      desc: "Native app development involves creating applications specifically for one operating system, such as Android or iOS. Developers use platform-specific programming languages and tools to build apps with high performance. Android: Kotlin, Java | iOS: Swift."
    },
    {
      num: "02",
      title: "Cross-Platform App Development",
      shortTitle: "Cross-Platform (Flutter)",
      icon: Tablet,
      tech: ["Flutter", "Dart", "React Native", "JavaScript"],
      advantage: "Saves development time and cost with one shared codebase launching on both Play Store & App Store.",
      previewAppName: "ShopEase Multi-OS",
      previewTag: "Flutter 3 · 120Hz Impeller",
      desc: "Cross-platform development allows developers to build one application that works on multiple operating systems, including Android and iOS. Tools: Flutter, React Native. Advantage: Saves development time and cost."
    },
    {
      num: "03",
      title: "Hybrid App Development",
      shortTitle: "Hybrid WebView Apps",
      icon: Layers,
      tech: ["HTML5", "CSS3", "JavaScript", "Ionic", "Cordova"],
      advantage: "Fast web-to-mobile wrapper allowing existing web teams to package apps quickly.",
      previewAppName: "CampusHub Hybrid",
      previewTag: "Ionic + Capacitor",
      desc: "Hybrid app development combines web technologies and mobile app features. Developers use a single codebase to create applications that can run on different platforms. Technologies: HTML, CSS, JavaScript. Tools: Ionic, Apache Cordova."
    },
    {
      num: "04",
      title: "Web App Development",
      shortTitle: "Browser Web Apps",
      icon: Globe,
      tech: ["HTML5", "CSS3", "JavaScript", "REST APIs"],
      advantage: "Instant access via any mobile or desktop browser without App Store installation steps.",
      previewAppName: "QuickDesk Cloud",
      previewTag: "Responsive Mobile Web",
      desc: "Web app development involves creating applications that run through web browsers. Users can access them without installing an application on their devices. Technologies: HTML, CSS, JavaScript."
    },
    {
      num: "05",
      title: "Progressive Web App (PWA)",
      shortTitle: "Progressive Web Apps",
      icon: Wifi,
      tech: ["Service Workers", "HTML", "CSS", "JavaScript"],
      advantage: "Installable onto home screens with offline caching and real-time push notifications.",
      previewAppName: "MetroGuide Offline",
      previewTag: "PWA · Offline Ready",
      desc: "Progressive Web Apps combine features of websites and mobile applications. They can be installed on devices and support offline access and push notifications. Technologies: HTML, CSS, JavaScript."
    }
  ];

  // Popular Career Roles (Exact 8 Roles from PDF Page 5)
  const careerRoles = [
    { title: "Android App Developer" },
    { title: "IOS App Developer" },
    { title: "Flutter Developer" },
    { title: "React Native Developer" },
    { title: "Mobile UI/UX Designer" },
    { title: "Mobile App Tester" },
    { title: "Freelance App Developer" },
    { title: "Full-Stack App Developer" }
  ];

  // Outcomes of the Course (Exact 6 items from PDF Page 5)
  const courseOutcomes = [
    { num: "01", text: "Learn the fundamentals of mobile app development and how applications work." },
    { num: "02", text: "Gain knowledge of programming languages such as Java and Kotlin." },
    { num: "03", text: "Create simple and attractive app layouts with easy navigation." },
    { num: "04", text: "Develop functional Android applications using Android Studio." },
    { num: "05", text: "Learn to identify bugs, test app performance, and improve functionality." },
    { num: "06", text: "Develop practical skills to start a career as an Android app developer or junior mobile app developer." }
  ];

  // Why Choose Us (Exact 7 points from PDF Page 6)
  const whyChooseUs = [
    { title: "Practical Training", metric: "70% Practical", icon: Zap, desc: "70% practical training." },
    { title: "Expert Trainers", metric: "Experts", icon: Users, desc: "Train with expert trainers." },
    { title: "Latest Curriculum", metric: "Updated", icon: Sparkles, desc: "Master up-to-date App Development tools." },
    { title: "Internships", metric: "Practical", icon: Briefcase, desc: "Gain practical experience." },
    { title: "Job Guidance", metric: "Career Support", icon: Compass, desc: "Receive guidance for your career." },
    { title: "Fees", metric: "Reasonable", icon: ShieldCheck, desc: "Reasonable fee structure." },
    { title: "Certifications", metric: "Certified", icon: Award, desc: "Get certified through our courses." }
  ];

  // 10 Course Modules (Exact verbatim from PDF Pages 7-9)
  const courseModules = [
    {
      num: "01",
      title: "Introduction to App Development",
      badge: "Module 01",
      topics: [
        "What is app development?",
        "Types of mobile applications",
        "Android and iOS platforms",
        "App development process",
        "Introduction to development tools"
      ]
    },
    {
      num: "02",
      title: "Programming Fundamentals",
      badge: "Module 02",
      topics: [
        "Introduction to programming",
        "Variables and data types",
        "Operators and conditions",
        "Loops and functions",
        "Basic coding concepts"
      ]
    },
    {
      num: "03",
      title: "Android App Development",
      badge: "Module 03",
      topics: [
        "Introduction to Android Studio",
        "Android application structure",
        "Activities and layouts",
        "UI components and navigation",
        "Building basic Android applications"
      ]
    },
    {
      num: "04",
      title: "UI/UX Design for Mobile Apps",
      badge: "Module 04",
      topics: [
        "User interface fundamentals",
        "Mobile app layout design",
        "Buttons, icons, and menus",
        "User experience principles",
        "Responsive app design"
      ]
    },
    {
      num: "05",
      title: "Database Management",
      badge: "Module 05",
      topics: [
        "Introduction to databases",
        "Data storage and management",
        "Firebase basics",
        "User authentication",
        "Connecting apps with databases"
      ]
    },
    {
      num: "06",
      title: "API Integration",
      badge: "Module 06",
      topics: [
        "Understanding APIs",
        "Connecting mobile apps with APIs",
        "Fetching and displaying data",
        "JSON basics",
        "Working with online services"
      ]
    },
    {
      num: "07",
      title: "App Testing and Debugging",
      badge: "Module 07",
      topics: [
        "Mobile app testing basics",
        "Identifying and fixing errors",
        "Performance testing",
        "App security fundamentals",
        "Improving app performance"
      ]
    },
    {
      num: "08",
      title: "AI Tools for App Development",
      badge: "Module 08",
      topics: [
        "Introduction to AI development tools",
        "AI-assisted coding",
        "Using AI for debugging",
        "Generating app ideas and features",
        "Improving development workflow"
      ]
    },
    {
      num: "09",
      title: "App Deployment and Publishing",
      badge: "Module 09",
      topics: [
        "Preparing apps for release",
        "App testing before launch",
        "Creating app icons and screenshots",
        "Google Play Store publishing basics",
        "App updates and maintenance"
      ]
    },
    {
      num: "10",
      title: "Live Project and Portfolio Development",
      badge: "Module 10",
      topics: [
        "Planning a mobile application",
        "Designing app screens",
        "Developing a real-time project",
        "Testing the completed application",
        "Building an app development portfolio"
      ]
    }
  ];

  // 3 Signature Mobile App Releases Built by Students
  const appPortfolioReleases = [
    {
      name: "Coimbatore Eats — Hyperlocal Food & Grocery App",
      version: "v2.4.0 · Signed AAB",
      stack: ["Flutter", "Dart", "Firebase Auth", "Google Maps API"],
      badge: "Play Store Spec",
      size: "18.4 MB",
      desc: "Full ordering flow featuring live delivery rider tracking, Razorpay checkout simulation, order status push notifications, and vendor dashboard."
    },
    {
      name: "FinTrack — Smart Expense & UPI Budget Tracker",
      version: "v1.8.2 · Release APK",
      stack: ["Kotlin", "Jetpack Compose", "SQLite / Room", "Material 3"],
      badge: "Native Android",
      size: "11.2 MB",
      desc: "Offline-first personal finance Android app built with Kotlin & Room DB featuring monthly spending analytics charts and instant CSV export."
    },
    {
      name: "MedSlot — Clinic Booking & AI Symptom Helper",
      version: "v3.0.1 · Hybrid Cloud",
      stack: ["React Native", "Supabase", "Gemini AI", "REST APIs"],
      badge: "AI + Mobile API",
      size: "16.0 MB",
      desc: "Real-time doctor slot scheduling mobile app with automated SMS/push reminders and an integrated Gemini AI appointment prep assistant."
    }
  ];

  // Tools & Technologies (PDF Pages 9-11) for Dual-Row Marquee
  const appIdesAndFrameworks = [
    { name: "Android Studio", role: "App Development Software", badge: "SOFTWARE", icon: "🤖" },
    { name: "Visual Studio Code & Xcode", role: "App Development Software", badge: "SOFTWARE", icon: "💻" },
    { name: "IntelliJ IDEA & Eclipse IDE", role: "App Development Software", badge: "SOFTWARE", icon: "🛠" },
    { name: "Java & Kotlin", role: "Programming Languages", badge: "LANGUAGE", icon: "K" },
    { name: "Dart & Flutter", role: "Cross-Platform Framework", badge: "FRAMEWORK", icon: "🦋" },
    { name: "React Native & JavaScript", role: "Frameworks & Scripting", badge: "FRAMEWORK", icon: "⚛" },
    { name: "Figma, Adobe XD & Sketch", role: "UI/UX Design & Prototyping", badge: "UI/UX", icon: "🎨" },
    { name: "Canva & Material Design", role: "UI/UX Design Systems", badge: "UI/UX", icon: "📐" }
  ];

  const appAiCloudAndLaunch = [
    { name: "Cursor AI & GitHub Copilot", role: "AI Tools for App Development", badge: "AI TOOL", icon: "⚡" },
    { name: "ChatGPT, Claude & Google Gemini", role: "AI Coding & Debugging", badge: "AI TOOL", icon: "🧠" },
    { name: "Firebase & Firebase AI Tools", role: "Backend & AI Services", badge: "BACKEND", icon: "🔥" },
    { name: "Supabase & Node.js", role: "Database & Backend Tools", badge: "BACKEND", icon: "🟢" },
    { name: "MySQL, MongoDB & SQLite", role: "Database Management Tools", badge: "DATABASE", icon: "🗄" },
    { name: "Postman, Selenium & Emulator", role: "App Testing & Support Tools", badge: "TESTING", icon: "📬" },
    { name: "Git & GitHub", role: "Version Control & Collaboration", badge: "SUPPORT", icon: "🐙" },
    { name: "Google Play Console & Firebase App Distribution", role: "Deployment & Publishing", badge: "PUBLISH", icon: "▶" },
    { name: "Apple App Store Connect, TestFlight & GCP", role: "Publishing & Cloud Platforms", badge: "PUBLISH", icon: "🍎" }
  ];

  // Exact 5 Authentic Student Reviews (PDF Pages 11-12)
  const studentReviews = [
    {
      name: "Varsha",
      location: "Coimbatore",
      review: "I had a positive learning experience at Upsera Academy. I joined the app development course in Coimbatore and through the course, I gained knowledge about coding, mobile app designing, and programming basics. The trainers were excellent as they taught us in layman terms and allotted us ample time for practice. I learned how to develop a mobile app and enjoyed the classes."
    },
    {
      name: "Manikandan",
      location: "Coimbatore",
      review: "I had no prior knowledge of the field and joined the Android app development course in Coimbatore. The sessions were smooth and I have learned to use Android Studio, as well as develop basic apps for mobile devices. The trainers were very approachable, and they helped me out with all my queries. The practical sessions were very helpful and added value to my knowledge."
    },
    {
      name: "Prasanth",
      location: "Coimbatore",
      review: "My experience at Upsera Academy was very good. Through the app development course in Coimbatore, I learned programming basics, app design, and mobile application testing. The trainers explained the lessons clearly and guided us during practical work. This course helped me improve my technical knowledge and confidence."
    },
    {
      name: "Vanaja",
      location: "Palladam",
      review: "I am happy that I chose Upsera Academy for learning app development. The Android app development course in Coimbatore helped me understand coding step by step. I also learned about app layouts, Android Studio, and basic project development. The trainers were supportive and answered all my questions patiently."
    },
    {
      name: "Gangothiri",
      location: "Madurai",
      review: "The app development course in Coimbatore at Upsera Academy was a useful learning experience. I learned about programming languages, mobile app development, and basic project work. The teaching was simple, and the practical sessions helped me understand each topic better. I would recommend the course to beginners interested in app development."
    }
  ];

  // Course Highlights (Exact 6 items from PDF Pages 12-13)
  const courseHighlights = [
    { num: "01", title: "Learn Through Practical Projects", desc: "Learn how to build mobile apps by working on simple projects and practical tasks. Get experience in creating app screens, adding features, and making apps easy to use." },
    { num: "02", title: "Complete Android App Development Training", desc: "Learn the basics of Android app development using tools and technologies like Android Studio, Java, Kotlin, app design, and database management." },
    { num: "03", title: "AI Tools for App Development", desc: "Understand how AI tools help in app development. Learn to use AI for writing code, finding errors, getting app ideas, and improving app features." },
    { num: "04", title: "Learn from Experienced Trainers", desc: "Get guidance from trainers who explain each topic in simple words. Clear your doubts, practise coding, and improve your app development skills." },
    { num: "05", title: "Practical Training & Internship Opportunities", desc: "Gain practical knowledge through coding exercises, app development projects, and internship opportunities. Understand how mobile apps are built and used in real life." },
    { num: "06", title: "Build Your Project Portfolio & Career Skills", desc: "Create your own mobile app projects and add them to your portfolio. Improve your coding knowledge and prepare for job opportunities as an Android App Developer or Mobile App Developer." }
  ];

  // Placement Support (PDF Page 13)
  const placementSteps = [
    { step: "01", title: "Resume Building", desc: "Craft recruiter-ready Android & Flutter resumes featuring Play Store projects and GitHub repositories." },
    { step: "02", title: "Interview Preparation", desc: "Practice Activity lifecycle questions, OOPs in Java/Kotlin, API integration logic, and state management." },
    { step: "03", title: "Career Guidance Sessions", desc: "1-on-1 guidance choosing between Native Android, Cross-Platform Flutter, or Full-Stack Mobile roles." },
    { step: "04", title: "Mock Interview Sessions", desc: "Simulated technical coding rounds and live app demo reviews with senior trainers." },
    { step: "05", title: "Job Readiness Training", desc: "Git workflow etiquette, bug reporting tools, Agile team collaboration, and client communication skills." },
    { step: "06", title: "Dedicated Placement Drives", desc: "Direct interview opportunities with Coimbatore IT companies, mobile startups, and product firms." }
  ];

  // Who Can Join (Exact 6 from PDF Page 14)
  const whoCanJoin = [
    { num: "01", title: "Students", desc: "Build real Android & Flutter apps during college to graduate with a live portfolio.", icon: GraduationCap },
    { num: "02", title: "Freshers", desc: "Start from basic programming concepts and launch your career as a Junior App Developer.", icon: Rocket },
    { num: "03", title: "Working Professionals", desc: "Transition into high-demand mobile engineering or upgrade to Flutter & AI dev workflows.", icon: Briefcase },
    { num: "04", title: "Entrepreneurs", desc: "Build and test your own startup mobile app MVP directly without massive agency fees.", icon: Building2 },
    { num: "05", title: "Freelancers", desc: "Deliver Android & cross-platform mobile apps for local businesses and global clients.", icon: Laptop },
    { num: "06", title: "Career Changers", desc: "No prior coding needed — step-by-step mentorship takes you from zero to Play Store release.", icon: Compass }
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

  // FAQs (Exact wording from PDF Pages 15-18)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. What is the Best App Development Course in Coimbatore?",
      a: "The best app development course should cover programming basics, app design, coding, testing, and practical projects. Students can learn mobile app development with hands-on training at Upsera Academy."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. What is the Duration of the App Development Course?",
      a: "The course duration varies depending on the syllabus and training schedule. Contact Upsera Academy to know the latest app development course duration and internship details."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the Fees for App Development Courses in Coimbatore?",
      a: "App development course fees vary based on the course syllabus, training period, and practical sessions. Contact Upsera Academy to get the latest course fee details."
    },
    {
      id: 4,
      categories: ["all", "eligibility"],
      q: "4. Do I Need Previous Coding Experience to Join an App Development Course?",
      a: "No. Previous coding experience is not required to join an app development course. Beginners can start learning programming fundamentals and app development from scratch."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who Can Enroll in an App Development Course?",
      a: "Students, freshers, graduates, job seekers, and working professionals interested in mobile application development can enroll in this course."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. Which Programming Languages Can I Learn in an App Development Course?",
      a: "Students can learn programming languages such as Java and Kotlin for Android development. They can also explore Flutter and other tools based on the course syllabus."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is App Development a Good Career Choice in Coimbatore?",
      a: "Yes. App development offers career opportunities in IT companies, software development firms, startups, and technology businesses. Skilled developers can work on mobile applications for different industries."
    },
    {
      id: 8,
      categories: ["all", "training"],
      q: "8. What Are the Subjects Taught in an App Development Course?",
      a: "The course may cover programming fundamentals, Android development, Java, Kotlin, Android Studio, UI design, app testing, debugging, database basics, and application development projects."
    },
    {
      id: 9,
      categories: ["all", "internship", "training"],
      q: "9. Do I Get to Work on Live Projects During the App Development Course?",
      a: "Practical projects help students understand how mobile applications are developed. Students can practise app design, coding, testing, and building functional applications during their training."
    },
    {
      id: 10,
      categories: ["all", "placements", "eligibility"],
      q: "10. Are There Job Opportunities for Freshers After Completing an App Development Course in Coimbatore?",
      a: "Yes. Freshers can apply for entry-level positions such as Junior Android Developer, Android App Developer, Mobile Application Developer, and Junior Software Developer based on their skills."
    },
    {
      id: 11,
      categories: ["all", "training"],
      q: "11. What is app testing and why is it important?",
      a: "App testing checks whether an application works correctly. It helps developers find errors, improve performance, and provide a better experience for users."
    },
    {
      id: 12,
      categories: ["all", "training"],
      q: "12. What is the best Android app development course in Coimbatore?",
      a: "The best course should cover programming basics, Android Studio, Java or Kotlin, app design, database management, and practical projects. Choose a course that provides hands-on training and proper guidance for beginners."
    },
    {
      id: 13,
      categories: ["all", "training"],
      q: "13. Is Kotlin better than Java for Android development?",
      a: "Kotlin offers simple syntax and modern programming features, making it a popular choice for Android development. Java is also useful because many existing Android applications use it."
    },
    {
      id: 14,
      categories: ["all", "placements"],
      q: "14. Is Android app development a good career in future?",
      a: "Android app development can be a good career choice for people interested in mobile technology and programming. Businesses use mobile applications for shopping, banking, education, and other services, creating opportunities for skilled developers."
    }
  ];

  const filteredFaqs = activeFaqCategory === 'all'
    ? faqs
    : faqs.filter(f => f.categories.includes(activeFaqCategory));

  const activeAppType = appTypes[activeAppTypeIdx];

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
              <span className="text-brand font-bold">App Development Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Smartphone size={14} className="text-brand animate-pulse" />
                  <span>Android &amp; Mobile App Development Training in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  App Development Course in Coimbatore &ndash; <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Build Powerful Apps</span> with AI Skills.
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Think Innovative. Code Creatively. Turn Your Ideas into Powerful Apps and a Successful Career!
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Bring your innovative ideas to life with our app development course in Coimbatore and learn to create mobile applications through hands-on training with state-of-the-art AI tools. Whether you&apos;re a beginner, a student, or a fresher, our Android App Development Course introduces you to essential app development, programming, user-friendly layouts, and testing through real-world projects.
                </p>

                {/* Highlight Bar (Strictly from PDF) */}
                <div className="flex flex-wrap items-center gap-4 mb-8 bg-white/95 backdrop-blur-sm border border-gray-100 px-5 py-3 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-black text-brand">
                    <Sparkles size={16} className="text-brand-light" />
                    <span>30% Theory · 70% Practical · 1M Training + 2M Internship</span>
                  </div>
                  <div className="h-4 w-px bg-gray-200 hidden sm:block" />
                  <div className="flex items-center gap-2 text-xs font-bold text-brand">
                    <Award size={16} className="text-brand" />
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

              {/* Right Column: Clean App Development Showcase (PDF Skills Only) */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-slate-900 border-2 border-indigo-200/80 shadow-2xl flex flex-col group">
                  <div className="bg-slate-950 px-4 py-2.5 flex items-center justify-between border-b border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Smartphone size={14} className="text-indigo-300" />
                      <span className="text-slate-200 font-sans font-bold text-[11px]">Android &amp; Mobile App Development</span>
                    </div>
                    <span className="text-[10px] text-indigo-300 font-semibold">
                      Coimbatore
                    </span>
                  </div>

                  {/* Mobile Developer Photo */}
                  <div className="relative overflow-hidden aspect-[16/11]">
                    <img
                      src={appDevHeroImg}
                      alt="Upsera Academy App Development Course in Coimbatore"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  </div>

                  {/* PDF Tools Summary Footer */}
                  <div className="bg-slate-950 p-4 border-t border-slate-800 text-left">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {['Java', 'Kotlin', 'Flutter', 'Android Studio', 'AI Tools'].map((tech) => (
                        <span key={tech} className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-white/10 text-indigo-100 border border-white/10">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-indigo-300 shrink-0" />
                      <span>1 Month Training + 2 Months Real Project Internship</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        
        {/* Section: Our Learning Approach (PDF Pages 2-3) */}
        <section className="mb-24 relative">
          <div className="bg-gradient-to-br from-white via-indigo-50/30 to-indigo-50/20 rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
                Pedagogy &amp; Practical Engineering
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
                <div className="text-[11px] text-gray-500 mt-1">Java/Kotlin OOPs &amp; mobile architecture</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Practical Coding</div>
                <div className="text-[11px] text-gray-500 mt-1">Android Studio labs, APIs &amp; testing</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Core Training</div>
                <div className="text-[11px] text-gray-500 mt-1">Layouts, Firebase DB &amp; AI tools</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Real Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Live mobile projects &amp; Play Store launch</div>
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

        {/* Section: What Is App Development? (PDF Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Mobile Ecosystem Overview
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
                What Is App Development?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-4">
                App development is the process of creating software applications for mobile phones, tablets, and other digital devices. It involves planning, designing, coding, testing, and launching applications based on user needs.
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                Developers build apps for online shopping, education, banking, entertainment, and business services. By joining an App Development Course in Coimbatore at Upsera Academy, students learn programming languages and tools like Java, Kotlin, Flutter, and Android Studio while mastering app design, coding, testing, and maintenance.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Smartphone size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Mobile UI &amp; Material Design</div>
                  <div className="text-[11px] text-gray-500 font-medium">Responsive Android layouts &amp; Figma screens</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                  <Code2 size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Kotlin, Java &amp; Flutter Code</div>
                  <div className="text-[11px] text-gray-500 font-medium">Native performance + Cross-platform builds</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-light text-white flex items-center justify-center shrink-0">
                  <Database size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Firebase, APIs &amp; Play Store</div>
                  <div className="text-[11px] text-gray-500 font-medium">Real-time auth, JSON APIs &amp; Store release</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of App Development (Strictly from PDF Pages 3-4) */}
        <section className="mb-24 scroll-mt-20" id="types-of-apps">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Types of App Development
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              App development is divided into different types based on the platform, technology, and purpose of the application.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {appTypes.map((item) => {
              const IconA = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center">
                        <IconA size={18} />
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

        {/* Section: Career Opportunities & Popular Roles (Strictly from PDF Pages 4-5) */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Popular Career Roles
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Career Opportunities After Completing App Development Courses in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                By learning app development, you can access a vast array of technology-related jobs and professions. Through hands-on training and experience gained by building real-world apps, even beginners can consider the following professional opportunities:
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
              Outcomes of the App Development Course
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

        {/* Section: Why Learn at Upsera Academy + Course Overview (PDF Pages 5-6) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Institutional Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for an App Development Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy helps students build practical app development skills through structured training and hands-on learning covering programming basics, Android app development, app design, coding, and testing.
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
                Upsera&apos;s App Development Course in Coimbatore imparts necessary skills and knowledge to students in designing and developing mobile apps. The course trains beginners in app development concepts, programming fundamentals, Android app engineering, and modern AI coding tools.
              </p>
              <p>
                The topics covered in this program are Android app development, UI/UX design, programming languages, mobile app testing, databases, APIs, app deployment, and AI tools.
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

        {/* Section: App Development Tools & Technologies You Will Master (Dual-Row Marquee) */}
        <section className="mb-24 scroll-mt-20" id="tools-technologies">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-brand text-xs font-black tracking-widest uppercase mb-3.5 shadow-2xs">
                <Sparkles size={14} className="text-brand-light" />
                <span>Industry Stack &amp; AI Suites</span>
              </div>
              <div className="flex flex-col items-center mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                  App Development Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Become skilled at mobile application development using real tools and tech. Design, build, test, and launch apps using popular IDEs, programming languages, backends, and AI coding platforms.
              </p>
            </div>

            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: IDEs, Languages & UI Frameworks */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...appIdesAndFrameworks, ...appIdesAndFrameworks].map((tool, idx) => (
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

              {/* Row 2: AI Tools, Databases, Testing & Store Publishing */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...appAiCloudAndLaunch, ...appAiCloudAndLaunch].map((tool, idx) => (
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
              Read authentic reviews from learners across Coimbatore, Palladam, and Madurai who built Android &amp; mobile apps at Upsera Academy.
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

        {/* Section: Course Highlights (PDF Pages 12-13) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Core Differentiators
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Android App Development Course in Coimbatore &ndash; Highlights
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

        {/* Section: Placement Support & Career Guidance (PDF Page 13) */}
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
                After completing the App Development Course in Coimbatore at Upsera Academy, students receive career guidance and placement support to prepare for job opportunities. We guide students with resume preparation, interview practice, and job-related skills to help launch their careers in mobile app development.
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

        {/* Section: Who Can Join (PDF Page 14) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Beginner Friendly &middot; Start From Scratch
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This App Development Course?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The App Development Course in Coimbatore at Upsera Academy is suitable for anyone interested in learning how to create mobile applications. No previous app development experience is required.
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

        {/* Section: Certification (PDF Page 14) */}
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and mobile app development skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and prove your capability in building real-world Android and cross-platform applications.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to enter the mobile application development industry.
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
                    <div className="text-sm font-black text-gray-900">Android &amp; Mobile App Development + AI</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering Kotlin, Java, Flutter, Android Studio, Firebase &amp; Play Store</div>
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

        {/* Section: How to Get Started (PDF Page 15) */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Admission Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              How to Get Started at Upsera Academy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy Getting Started Guide &ndash; 4 simple steps to begin your mobile developer journey.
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

        {/* Section: All 15 FAQs - Kraftshala Inspired Clean Architecture */}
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
              Frequently Asked Questions regarding Android &amp; Mobile App Development Course in Coimbatore at Upsera Academy.
            </p>
          </div>

          {/* Kraftshala 2-Column Architecture */}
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
                  <span>Free Mobile Career Consultation</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Build &amp; Launch Your <br />
                  <span className="text-indigo-300">First Mobile App at Upsera</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our senior Android &amp; Flutter mentors in Coimbatore to get your customized 10-module syllabus, fee installments, and upcoming batch timings.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Free 1-on-1 Career &amp; Kotlin/Flutter Track Guidance</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Complete 10-Module App Dev Syllabus PDF</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>30% Theory · 70% Practical · 2-Month Real App Internship</span>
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
                  Enquire for App Development Course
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
                      placeholder="e.g. Manikandan S"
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
                        placeholder="e.g. manikandan@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Preferred Track &amp; Mode
                    </label>
                    <select
                      name="mode"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                    >
                      <option value="Android Kotlin + Flutter Classroom (Coimbatore)">Classroom / Offline (Coimbatore Campus)</option>
                      <option value="Interactive Live Online">Interactive Live Online</option>
                      <option value="Weekend Batch">Weekend Professional Batch</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
                      Questions / Notes (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Ask about Android Studio, Flutter, Play Store release, batch timings..."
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

export default AppDevelopmentCourse;
