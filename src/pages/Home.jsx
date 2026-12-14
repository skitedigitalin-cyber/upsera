import React, { useState, useRef, useEffect } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  TrendingUp, 
  Menu, 
  X, 
  Play, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  ChevronLeft,
  Sparkles, 
  Laptop, 
  BookOpen, 
  Users, 
  ShieldCheck, 
  Target, 
  Phone, 
  Compass, 
  Code, 
  Palette, 
  Video, 
  Search, 
  Layers, 
  Check, 
  ExternalLink,
  ChevronRight,
  ChevronDown,
  FileCheck2,
  Building2,
  Lightbulb,
  Cpu,
  Clock,
  SlidersHorizontal,
  LayoutGrid,
  Rocket,
  Quote,
  MapPin,
  BadgeCheck,
  Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import sealImg from '../assets/seal.png';
import './Home.css';

import sasiImg from '../assets/team/sasi-prakash.png';
import prabakaranImg from '../assets/team/prabakaran.png';
import subramaniImg from '../assets/team/subramanii.png';
import ranjithImg from '../assets/team/Ranjith.png';

const teamList = [
  { 
    name: 'Sasiprakash', 
    role: 'Founder & CEO', 
    badge: '★ Executive Mentor',
    skills: ['Strategic Growth', '120+ Hiring Partners', 'Leadership'],
    focus: 'Institutional vision, corporate hiring alliances, and executive leadership guidance.',
    img: sasiImg,
    linkedin: 'http://linkedin.com/in/sasiprakash-a-7610ba282'
  },
  { 
    name: 'Prabakaran', 
    role: 'Digital Marketing & Growth', 
    badge: 'Performance Lead',
    skills: ['Google & Meta Ads', 'SEO Growth Audits', 'Conversion Funnels'],
    focus: 'Live client ad budgets, ROI optimization, conversion tracking, and search engine domination.',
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

const coursesData = [
  {
    id: 'digital-marketing',
    track: '01',
    title: 'Digital Marketing',
    category: 'marketing',
    badge: 'Popular',
    tagline: 'Meta Ads & Growth Strategy',
    outcome: '★ Live Client Ad Campaigns & Analytics',
    duration: '3.5 Months',
    mode: 'Online / Offline',
    accent: 'from-[#1e1b4b] via-[#2a2468] to-[#3b328a]',
    image: '/courses/digital-marketing.jpg',
    desc: 'Master full-funnel marketing strategies, meta ads, lead generation, brand scaling, and analytics.',
    topics: ['Social Media Marketing', 'Google & Meta Ads', 'Campaign Strategy', 'Web Analytics'],
    icon: Target
  },
  {
    id: 'seo',
    track: '02',
    title: 'SEO',
    category: 'marketing',
    badge: 'High Demand',
    tagline: 'Search Ranking & AI Discovery',
    outcome: '★ Real Website Audit & 1st Page Rank',
    duration: '3 Months',
    mode: 'Online / Offline',
    accent: 'from-[#141d40] via-[#1d2d5a] to-[#254278]',
    image: '/courses/seo.jpg',
    desc: 'Dominate organic search with in-depth keyword analysis, technical audits, on-page SEO, and backlink strategies.',
    topics: ['Technical SEO Audits', 'Keyword Research', 'On-Page Optimization', 'AEO & GEO Search'],
    icon: Search
  },
  {
    id: 'ui-ux',
    track: '03',
    title: 'UI/UX Design',
    category: 'creative',
    badge: 'In Demand',
    tagline: 'Figma Systems & User Empathy',
    outcome: '★ Commercial Figma Design Portfolio',
    duration: '3.5 Months',
    mode: 'Online / Offline',
    accent: 'from-[#1c194e] via-[#29236b] to-[#3d318e]',
    image: '/courses/ui-ux.jpg',
    desc: 'Design beautiful, intuitive digital experiences with industry-standard wireframing, Figma systems, and user research.',
    topics: ['Figma Systems', 'User Research & Personas', 'Wireframing & Prototyping', 'Design System Governance'],
    icon: Compass
  },
  {
    id: 'mern-stack',
    track: '04',
    title: 'MERN Stack Development',
    category: 'tech',
    badge: 'Flagship',
    tagline: 'Full Stack React & Node Microservices',
    outcome: '★ Multi-Tenant SaaS Cloud App',
    duration: '4.5 Months',
    mode: 'Online / Offline',
    accent: 'from-[#141b38] via-[#1c2952] to-[#253d74]',
    image: '/courses/mern-stack.jpg',
    desc: 'Build full-fledged modern web applications with MongoDB, Express.js, React.js, and Node.js from scratch.',
    topics: ['React Frontend', 'Node & Express APIs', 'MongoDB Databases', 'Cloud Deployment'],
    icon: Code
  },
  {
    id: 'full-stack',
    track: '05',
    title: 'Full Stack Development',
    category: 'tech',
    badge: 'Comprehensive',
    tagline: 'Enterprise Cloud Architecture',
    outcome: '★ Production CI/CD & Cloud Systems',
    duration: '5 Months',
    mode: 'Online / Offline',
    accent: 'from-[#18214c] via-[#20316b] to-[#2b448a]',
    image: '/courses/full-stack.jpg',
    desc: 'End-to-end software development covering frontend architectures, backend logic, microservices, and databases.',
    topics: ['Next.js & React', 'Relational Databases', 'REST & GraphQL APIs', 'Production Hosting'],
    icon: Laptop
  },
  {
    id: 'graphic-design',
    track: '06',
    title: 'Graphic Design',
    category: 'creative',
    badge: 'Creative',
    tagline: 'Visual Identity & Brand Kits',
    outcome: '★ Complete Brand Identity Client Kit',
    duration: '3 Months',
    mode: 'Studio / Offline',
    accent: 'from-[#2b194c] via-[#43216c] to-[#602787]',
    image: '/courses/graphic-design.jpg',
    desc: 'Master visual communication, typography, color harmony, branding, Photoshop, and Illustrator techniques.',
    topics: ['Brand Identity', 'Social Media Creatives', 'Typography & Color Theory', 'Photoshop & Illustrator'],
    icon: Palette
  },
  {
    id: 'video-editing',
    track: '07',
    title: 'Video Editing',
    category: 'creative',
    badge: 'High Growth',
    tagline: 'Cinematic Motion & Short Reels',
    outcome: '★ Cinematic Commercial Showreel',
    duration: '3 Months',
    mode: 'Studio / Offline',
    accent: 'from-[#201840] via-[#30215e] to-[#452b80]',
    image: '/courses/video-editing.jpg',
    desc: 'Edit professional cinematic videos, YouTube contents, and short-form reels with Premiere Pro and After Effects.',
    topics: ['Premiere Pro & After Effects', 'Transitions & Effects', 'Audio Mastering', 'Reels & Shorts Workflow'],
    icon: Video
  }
];

const successStoriesData = [
  {
    name: 'Pandi Santhiya',
    role: 'UI/UX Product Designer',
    company: 'Design Studio',
    tag: 'Placed at Top Studio',
    track: 'UI/UX Design',
    image: '/achievers/pandi.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Mastered Figma auto-layout and design systems, cracked product design interviews in 90 days.'
  },
  {
    name: 'Franklin',
    role: 'Frontend Web Engineer',
    company: 'Tech Innovations',
    tag: 'Placed as Web Engineer',
    track: 'Web Engineering',
    image: '/achievers/franklin.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Built full production web applications in Upsera practical labs with mentor reviews.'
  },
  {
    name: 'Bhuvana',
    role: 'Digital Marketing Specialist',
    company: 'Accenture, Bangalore',
    tag: 'Hired at Accenture',
    track: 'Personal Branding',
    image: '/achievers/bhuvana.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Practical brand storytelling and digital growth strategies helped me secure a role at Accenture.'
  },
  {
    name: 'Minnikodi',
    role: 'SEO & Growth Specialist',
    company: 'Fu-glide, Dindigul',
    tag: 'Hired at Fu-glide',
    track: 'SEO Strategy',
    image: '/achievers/minnikodi.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Learned hands-on keyword ranking and technical SEO audits on live commercial websites.'
  },
  {
    name: 'Priya S.',
    role: 'Digital Marketing Lead',
    company: 'Media Solutions, CBE',
    tag: 'Placed in 45 Days',
    track: 'Digital Marketing',
    image: '/about-hero-girl.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Executed live Google Ad campaigns and ROI optimization with 1-on-1 mentor guidance.'
  },
  {
    name: 'Karthik M.',
    role: 'Full Stack MERN Developer',
    company: 'Product Startup, Tiruppur',
    tag: 'Placed at Tech Startup',
    track: 'Full Stack Dev',
    image: '/boy.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Building full stack web apps with React and MongoDB gave me the portfolio to stand out.'
  },
  {
    name: 'Vijay R.',
    role: 'Video Editor & Motion Designer',
    company: 'Media House, CBE',
    tag: 'Placed at Media Studio',
    track: 'Video Editing',
    image: '/boy2.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    quote: 'Video editing workflows and color grading drills helped me build an outstanding reel.'
  }
];

// Cloned 3x for true infinite seamless loop
const extendedSuccessStories = [
  ...successStoriesData,
  ...successStoriesData,
  ...successStoriesData
];

const whyChooseFeatures = [
  {
    icon: Laptop,
    title: 'Practical, Hands-On Training',
    desc: 'Learn through 70% practical exercises, guided activities, and skill-based tasks.',
    bgColor: 'bg-brand/10',
    textColor: 'text-brand',
    borderHighlight: false
  },
  {
    icon: Briefcase,
    title: 'Project Training',
    desc: 'Hands-on projects with real use cases, client briefs, and live deployments.',
    bgColor: 'bg-indigo-50',
    textColor: 'text-brand',
    borderHighlight: true
  },
  {
    icon: BookOpen,
    title: 'Industry-Focused Syllabus',
    desc: 'Learn modern skills aligned with real-world demand and evolving tech standards.',
    bgColor: 'bg-purple-50',
    textColor: 'text-[#36308a]',
    borderHighlight: false
  },
  {
    icon: Users,
    title: 'Mock Interviews',
    desc: 'Practice 1-on-1 technical and HR mock interviews to boost interview confidence.',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderHighlight: false
  },
  {
    icon: Cpu,
    title: 'AI-Powered Learning Workflows',
    desc: 'Discover modern AI tools and automated workflows across marketing, design, and coding to work smarter.',
    bgColor: 'bg-brand/10',
    textColor: 'text-brand',
    borderHighlight: false
  },
  {
    icon: Target,
    title: 'Career-Focused Skill Development',
    desc: 'Build technical depth, communication, and problem-solving skills for career growth.',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-700',
    borderHighlight: false
  },
  {
    icon: TrendingUp,
    title: 'Updated Learning Approach',
    desc: 'Explore new tools, frameworks, and modern workflows to stay ahead in tech.',
    bgColor: 'bg-indigo-50',
    textColor: 'text-brand',
    borderHighlight: false
  },
  {
    icon: ShieldCheck,
    title: 'Beginner-Friendly Learning',
    desc: 'Start with essential concepts and progress toward advanced skills step-by-step.',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderHighlight: false
  },
  {
    icon: Lightbulb,
    title: 'Creative Thinking and Innovation',
    desc: 'Develop your ability to generate fresh ideas, explore approaches, and solve problems.',
    bgColor: 'bg-purple-50',
    textColor: 'text-[#36308a]',
    borderHighlight: false
  },
  {
    icon: Layers,
    title: 'Portfolio Development',
    desc: 'Build a verified collection of practical work to showcase to top recruiters.',
    bgColor: 'bg-brand/10',
    textColor: 'text-brand',
    borderHighlight: true
  },
  {
    icon: Compass,
    title: 'Flexible Learning Opportunities',
    desc: 'Choose a flexible learning pace that matches your interests and goals.',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-700',
    borderHighlight: false
  },
  {
    icon: Award,
    title: 'Years Of Experience',
    desc: 'Expert industry trainers with strong fundamentals and 100% placement track record.',
    bgColor: 'bg-indigo-50',
    textColor: 'text-brand',
    borderHighlight: false
  }
];

const testimonialsDataRow1 = [
  {
    name: 'Minnikodi',
    role: 'SEO & Growth Strategy Alumna',
    workplace: 'Fu-glide, Dindigul',
    location: 'Dindigul',
    image: '/achievers/minnikodi.jpg',
    tag: 'Placed at Fu-glide',
    highlight: 'Hired in 45 Days',
    quote: 'I learned SEO through the practical drills at Upsera Academy. It helped me master keyword research, technical site audits, and ranking factors. The training gave me real capabilities that helped me get hired at Fu-glide.',
    rating: 5
  },
  {
    name: 'Bhuvana',
    role: 'Personal Branding & Marketing Alumna',
    workplace: 'Accenture, Bangalore',
    location: 'Bangalore',
    image: '/achievers/bhuvana.jpg',
    tag: 'Placed at Accenture',
    highlight: 'Storytelling & Strategy',
    quote: 'The Personal Branding and marketing training helped me elevate storytelling, planning, and digital strategy. The hands-on project drills gave me immense confidence during interviews. I am proud to be working at Accenture now.',
    rating: 5
  },
  {
    name: 'Franklin',
    role: 'Frontend Web Engineer',
    workplace: 'Tech Innovations',
    location: 'Coimbatore',
    image: '/achievers/franklin.jpg',
    tag: 'Full Stack Offer',
    highlight: 'Real Production Code',
    quote: 'Upsera practical coding labs bridge the gap between theory and actual company work. Building production web applications and having mentors review my code daily gave me the exact skills needed to crack developer rounds.',
    rating: 5
  },
  {
    name: 'Pandi Santhiya',
    role: 'UI/UX Product Designer',
    workplace: 'Top Design Studio',
    location: 'Coimbatore',
    image: '/achievers/pandi.jpg',
    tag: 'Design Studio Offer',
    highlight: 'Portfolio On Behance',
    quote: 'Learning Figma, wireframing, and design systems at Upsera was a turning point. Mentors helped me build an end-to-end design case study that impressed recruiters on Behance and opened high-paying doors.',
    rating: 5
  }
];

const testimonialsDataRow2 = [
  {
    name: 'Priya S.',
    role: 'Digital Marketing Specialist',
    workplace: 'Digital Media Agency',
    location: 'RS Puram, Coimbatore',
    image: '/about-hero-girl.jpg',
    tag: 'Performance Marketing',
    highlight: 'Live Ad Campaigns',
    quote: 'My experience at Upsera Academy was wonderful. I learned Google Ads, SEO, and social media campaigns hands-on with live budgets. The practical explanations helped me understand how real businesses scale their online visibility.',
    rating: 5
  },
  {
    name: 'Karthik M.',
    role: 'Full Stack MERN Developer',
    workplace: 'Product Startup',
    location: 'Tiruppur',
    image: '/boy.png',
    tag: 'MERN Stack Offer',
    highlight: 'React & Node Architecture',
    quote: 'Learning full stack development at Upsera gave me solid fundamentals in React, Node, and database design. The live project capstone was the key highlight that proved my skills to tech recruiters.',
    rating: 5
  },
  {
    name: 'Naveen T.',
    role: 'Mobile App Developer',
    workplace: 'App Solutions Lab',
    location: 'Thanjavur',
    image: '/team-3.jpg',
    tag: 'Android & Flutter',
    highlight: 'Mobile App Architecture',
    quote: 'The App Development course introduced me to building Android and Flutter apps with modern workflows. The trainer explained UI architecture and debugging step by step, making complex builds very simple.',
    rating: 5
  },
  {
    name: 'Divya P.',
    role: 'Graphic Design & Brand Identity',
    workplace: 'Creative Brand Studio',
    location: 'Sundarapuram, Coimbatore',
    image: '/team-2.jpg',
    tag: 'Brand Identity Lead',
    highlight: 'Visual Design Systems',
    quote: 'The graphic design training refined my sense of typography, color schemes, and corporate branding. Creating real marketing collateral during classes helped me transition straight into client design work.',
    rating: 5
  },
  {
    name: 'Vijay R.',
    role: 'Video Editor & Motion Artist',
    workplace: 'Media Production House',
    location: 'Coimbatore',
    image: '/boy2.png',
    tag: 'Motion & Post-Production',
    highlight: 'Video Editing & Reels',
    quote: 'From timeline pacing to sound design and motion transitions, Upsera video editing training gave me real post-production editing skills. The hands-on project reviews were super valuable.',
    rating: 5
  }
];

const placementStages = [
  {
    num: '01',
    title: 'Career Guidance Sessions',
    shortTitle: 'Career Guidance',
    tagline: 'Personalized 1-on-1 Career Architecture',
    desc: 'One-on-one clarity discussions with senior tech mentors to map out your strongest skills, select high-demand market specializations, and set clear milestones.',
    icon: Compass,
    highlights: [
      'Personalized 90-day career roadmap',
      'In-depth market demand & tech stack analysis',
      'Dedicated senior placement mentor assignment'
    ],
    metric: { value: '1-on-1', label: 'Dedicated Guidance' }
  },
  {
    num: '02',
    title: 'ATS Resume Engineering',
    shortTitle: 'Resume Building',
    tagline: 'Keyword-Optimized Corporate Resumes',
    desc: 'ATS-tailored resumes that highlight real project achievements, tech stacks, and production metrics to consistently pass corporate screening algorithms.',
    icon: FileCheck2,
    highlights: [
      '95%+ ATS compatibility score',
      'Production project impact phrasing',
      'GitHub & live portfolio audits'
    ],
    metric: { value: '95%+', label: 'ATS Screening Pass' }
  },
  {
    num: '03',
    title: 'Mock Interview Sessions',
    shortTitle: 'Mock Interviews',
    tagline: 'Simulated Coding & Technical Rounds',
    desc: 'Live simulated coding rounds and case interview sessions conducted by working tech leads to eradicate hesitation and build interview composure.',
    icon: Users,
    highlights: [
      'Live code problem-solving drills',
      'Line-by-line real-time evaluation',
      'Confidence & composure training'
    ],
    metric: { value: '10+', label: 'Simulated Mocks' }
  },
  {
    num: '04',
    title: 'Technical Interview Preparation',
    shortTitle: 'Interview Prep',
    tagline: 'Deep-Dive Subject & Scenario Drills',
    desc: 'Structured technical deep-dives, system architecture walkthroughs, and HR behavioral interview drills with real-time actionable feedback.',
    icon: Target,
    highlights: [
      'Core architecture & scenario drills',
      'HR behavioral question preparation',
      'Salary negotiation guidance'
    ],
    metric: { value: '100%', label: 'Concept Mastery' }
  },
  {
    num: '05',
    title: 'Job Readiness Training',
    shortTitle: 'Job Readiness',
    tagline: 'Corporate Workplace & Agile Acumen',
    desc: 'Professional workplace etiquette, team communication, sprint planning, Git workflows, and presentation skills to hit the ground running on day one.',
    icon: Award,
    highlights: [
      'Agile sprints & Jira/Git workflows',
      'Corporate communication etiquette',
      'Client presentation mastery'
    ],
    metric: { value: 'Day 1', label: 'Workplace Ready' }
  },
  {
    num: '06',
    title: 'Direct Placement Assistance',
    shortTitle: 'Placement Drives',
    tagline: 'Exclusive Walks-Ins & Corporate Drives',
    desc: 'Direct access to our curated hiring network with 120+ corporate partners, dedicated recruitment drives, and continuous interview opportunities.',
    icon: Briefcase,
    highlights: [
      'Direct interview calls & walk-ins',
      '120+ corporate hiring network',
      'Offer letter evaluation & support'
    ],
    metric: { value: '120+', label: 'Hiring Partners' }
  }
];

const hiringPartnersRow1 = [
  {
    name: 'Amazon',
    sector: 'Cloud & E-Commerce',
    badge: '18+ Placed',
    logo: (
      <div className="flex items-center gap-1.5 font-black text-xl text-slate-900 tracking-tight">
        <span>amazon</span>
        <span className="w-2 h-2 rounded-full bg-amber-500 mt-1"></span>
      </div>
    )
  },
  {
    name: 'Zoho Corporation',
    sector: 'Enterprise SaaS',
    badge: '32+ Placed',
    logo: (
      <div className="flex items-center gap-2">
        <div className="grid grid-cols-2 gap-0.5 w-5 h-5 flex-shrink-0">
          <span className="bg-red-500 rounded-xs"></span>
          <span className="bg-green-500 rounded-xs"></span>
          <span className="bg-blue-500 rounded-xs"></span>
          <span className="bg-amber-400 rounded-xs"></span>
        </div>
        <span className="font-extrabold text-lg text-slate-900 tracking-wider">ZOHO</span>
      </div>
    )
  },
  {
    name: 'TATA Consultancy Services',
    sector: 'Global IT Consulting',
    badge: '45+ Placed',
    logo: (
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-md bg-[#00529B] text-white font-black text-xs flex items-center justify-center">T</span>
        <span className="font-black text-lg tracking-widest text-[#00529B]">TCS</span>
      </div>
    )
  },
  {
    name: 'Accenture',
    sector: 'Strategy & Cloud',
    badge: '24+ Placed',
    logo: (
      <div className="flex items-center gap-1 font-bold text-lg text-slate-900">
        <span>accenture</span>
        <span className="text-purple-600 font-black text-xl leading-none">&gt;</span>
      </div>
    )
  },
  {
    name: 'Cognizant',
    sector: 'Digital Engineering',
    badge: '20+ Placed',
    logo: (
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 text-xs font-black">C</span>
        <span className="font-extrabold text-base tracking-tight text-slate-900">Cognizant</span>
      </div>
    )
  },
  {
    name: 'Infosys',
    sector: 'Enterprise Tech',
    badge: '28+ Placed',
    logo: (
      <div className="flex items-center font-black text-lg tracking-wide text-[#007CC3] italic font-serif">
        <span>Infosys</span>
      </div>
    )
  }
];

const hiringPartnersRow2 = [
  {
    name: 'Wipro Technologies',
    sector: 'Cloud Solutions',
    badge: '19+ Placed',
    logo: (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        </div>
        <span className="font-bold text-base text-slate-900">wipro</span>
      </div>
    )
  },
  {
    name: 'HCLTech',
    sector: 'Supercharging Progress',
    badge: '16+ Placed',
    logo: (
      <div className="flex items-center gap-1">
        <span className="font-black text-lg text-blue-600">HCL</span>
        <span className="font-extrabold text-base text-slate-900">Tech</span>
      </div>
    )
  },
  {
    name: 'Robert Bosch',
    sector: 'AI & IoT Systems',
    badge: '14+ Placed',
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center">
          <div className="w-2 h-2 bg-red-600 rounded-full"></div>
        </div>
        <span className="font-black text-lg tracking-wider text-slate-900">BOSCH</span>
      </div>
    )
  },
  {
    name: 'IBM',
    sector: 'Cognitive Computing',
    badge: '12+ Placed',
    logo: (
      <div className="flex items-center font-black text-xl tracking-widest text-[#0530AD]">
        <span>IBM</span>
      </div>
    )
  },
  {
    name: 'EY Ernst & Young',
    sector: 'Tax & Advisory',
    badge: '15+ Placed',
    logo: (
      <div className="flex items-center gap-1.5 bg-slate-950 text-white px-2 py-0.5 rounded-md">
        <span className="font-black text-sm text-yellow-400">EY</span>
        <span className="text-[8px] font-semibold text-gray-300 border-l border-gray-700 pl-1 leading-tight">
          Building a better<br/>working world
        </span>
      </div>
    )
  },
  {
    name: 'Freshworks',
    sector: 'SaaS Customer Tech',
    badge: '10+ Placed',
    logo: (
      <div className="flex items-center gap-1.5">
        <span className="w-5 h-5 rounded-md bg-gradient-to-tr from-amber-500 to-rose-500 text-white text-[10px] font-black flex items-center justify-center">fw</span>
        <span className="font-black text-base text-slate-900 tracking-tight">freshworks</span>
      </div>
    )
  }
];

function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [courseFilter, setCourseFilter] = useState('all');
  const [selectedCourseForForm, setSelectedCourseForForm] = useState('Digital Marketing');
  const [expandedCourseId, setExpandedCourseId] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [formStatus, setFormStatus] = useState('idle');
  const sliderRef = useRef(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(successStoriesData.length);
  const [isVideoTransitionEnabled, setIsVideoTransitionEnabled] = useState(true);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const videoTrackRef = useRef(null);
  const [videoStepWidth, setVideoStepWidth] = useState(300);
  const touchStartXRef = useRef(0);
  const [activePlacementStage, setActivePlacementStage] = useState(0);
  const [isPlacementPaused, setIsPlacementPaused] = useState(false);

  // Measure exact step width (card width + gap) dynamically across all screen sizes
  useEffect(() => {
    const updateStepWidth = () => {
      if (videoTrackRef.current && videoTrackRef.current.children.length > 1) {
        const first = videoTrackRef.current.children[0];
        const second = videoTrackRef.current.children[1];
        if (first && second) {
          const step = second.offsetLeft - first.offsetLeft;
          if (step > 0) setVideoStepWidth(step);
        }
      }
    };
    updateStepWidth();
    const timer = setTimeout(updateStepWidth, 250);
    window.addEventListener('resize', updateStepWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateStepWidth);
    };
  }, []);

  // Re-enable transition smoothly after instant snap
  useEffect(() => {
    if (!isVideoTransitionEnabled) {
      const raf = requestAnimationFrame(() => {
        setIsVideoTransitionEnabled(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isVideoTransitionEnabled]);

  // Pause carousel when tab is in background to prevent CSS transition drops
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsVideoPaused(true);
      } else {
        const total = successStoriesData.length;
        setIsVideoTransitionEnabled(false);
        setCurrentVideoIndex(prev => {
          if (prev >= total * 2 || prev < total) {
            return total;
          }
          return prev;
        });
        setIsVideoPaused(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const handleNextVideo = () => {
    const total = successStoriesData.length;
    setCurrentVideoIndex(prev => {
      if (prev >= total * 2) {
        setIsVideoTransitionEnabled(false);
        return total + 1;
      }
      setIsVideoTransitionEnabled(true);
      return prev + 1;
    });
  };

  const handlePrevVideo = () => {
    const total = successStoriesData.length;
    setCurrentVideoIndex(prev => {
      if (prev <= total) {
        setIsVideoTransitionEnabled(false);
        return total * 2 - 1;
      }
      setIsVideoTransitionEnabled(true);
      return prev - 1;
    });
  };

  const handleVideoTransitionEnd = () => {
    const total = successStoriesData.length;
    if (currentVideoIndex >= total * 2) {
      // Reached Set 3 -> seamlessly and instantly snap back to identical Set 2
      setIsVideoTransitionEnabled(false);
      setCurrentVideoIndex(currentVideoIndex - total);
    } else if (currentVideoIndex < total) {
      // Reached Set 1 -> seamlessly and instantly snap forward to identical Set 2
      setIsVideoTransitionEnabled(false);
      setCurrentVideoIndex(currentVideoIndex + total);
    }
  };

  // Auto-slide every 3.5 seconds in an endless forward loop without ever jumping back
  useEffect(() => {
    if (isVideoPaused) return;
    const interval = setInterval(() => {
      handleNextVideo();
    }, 3500);
    return () => clearInterval(interval);
  }, [isVideoPaused]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (diff > 45) {
      handleNextVideo();
    } else if (diff < -45) {
      handlePrevVideo();
    }
  };

  useEffect(() => {
    if (isPlacementPaused) return;
    const timer = setInterval(() => {
      setActivePlacementStage(prev => (prev + 1) % placementStages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlacementPaused]);

  const toggleCourseExpand = (id) => {
    setExpandedCourseId(prev => prev === id ? null : id);
  };

  // Modern Interactive Course Studio State (All 7 Career Tracks)
  const [activeCourseId, setActiveCourseId] = useState('digital-marketing');
  const [isCourseStudioPaused, setIsCourseStudioPaused] = useState(false);

  // Auto-cycle active course smoothly every 5 seconds (pauses on hover)
  useEffect(() => {
    if (isCourseStudioPaused) return;
    const timer = setInterval(() => {
      setActiveCourseId(prev => {
        const idx = coursesData.findIndex(c => c.id === prev);
        const nextIdx = (idx + 1) % coursesData.length;
        return coursesData[nextIdx].id;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [isCourseStudioPaused]);

  const activeCourse = coursesData.find(c => c.id === activeCourseId) || coursesData[0];

  const handleNextCourse = () => {
    const idx = coursesData.findIndex(c => c.id === activeCourseId);
    const nextIdx = (idx + 1) % coursesData.length;
    setActiveCourseId(coursesData[nextIdx].id);
  };

  const handlePrevCourse = () => {
    const idx = coursesData.findIndex(c => c.id === activeCourseId);
    const prevIdx = (idx - 1 + coursesData.length) % coursesData.length;
    setActiveCourseId(coursesData[prevIdx].id);
  };

  const handleEnrollInCourse = (courseTitle) => {
    setSelectedCourseForForm(courseTitle);
    const enrollEl = document.getElementById('enroll');
    if (enrollEl) {
      enrollEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = window.innerWidth < 640 ? 320 : 430;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleJoinSubmit = async (e) => {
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
        setTimeout(() => setFormStatus('idle'), 3000);
      } else {
        alert("Something went wrong. Please try again.");
        setFormStatus('idle');
      }
    } catch (error) {
      alert("Error sending message. Please try again.");
      setFormStatus('idle');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 overflow-hidden relative">
      {/* Ambient Brand Glows */}
      <div className="brand-glow glow-1"></div>
      <div className="brand-glow glow-2"></div>
      <div className="brand-glow glow-3"></div>
      <div className="brand-glow glow-4"></div>

      {/* Mobile Sidebar Menu */}
      <div className={`fixed inset-0 bg-black/50 z-[200] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}>
        <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-[210] transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <span className="font-bold text-brand text-xl">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-brand bg-gray-50 p-2 rounded-lg transition">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-6 text-lg font-semibold text-gray-700">
            <Link to="/" className="text-brand font-bold transition" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
            <Link to="/course" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Courses</Link>
            <Link to="/contact" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="h-px bg-gray-100 my-2"></div>
            <a href="#enroll" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand text-white text-center py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md font-bold">
              Enroll Now
            </a>
          </nav>
        </div>
      </div>

      {/* Header */}
      <header className="custom-header">
        <div className="logo-container">
          <Link to="/">
            <img src="/logo.png" alt="Upsera Logo" className="custom-logo" />
          </Link>
        </div>
        <nav className="nav-pill hidden md:flex">
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/course">Courses</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <a href="#enroll" className="btn-enroll hidden md:block">
            Enroll Now
          </a>
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-brand p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-gray-200 transition">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Hero Section - 2-Column Split Layout */}
      <section className="relative z-10 overflow-hidden max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-6 pb-12 md:py-16 min-h-[calc(100vh-100px)] flex items-center">
        <div className="hero-bg-grid"></div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Column: Heading, Details & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-20">
            
            {/* Top Announcement Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs sm:text-sm font-bold uppercase tracking-wider mb-5 animate-[fadeIn_0.8s_ease-out]">
              <Sparkles size={15} className="text-brand-light" />
              <span>YOUR FUTURE STARTS WITH THE RIGHT SKILLS</span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[50px] xl:text-[56px] font-black text-brand leading-[1.12] tracking-tight mb-5 animate-[fadeInUp_1s_ease-out]">
              Learn Practical Skills.<br className="hidden sm:inline" />{' '}
              <span className="text-brand-light">Create Your Future</span><br className="hidden sm:inline" />{' '}
              with Upsera Academy.
            </h1>

            {/* Subtitle / Description */}
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl mb-8 font-normal animate-[fadeInUp_1.2s_ease-out]">
              Discover practical training, hands-on projects &amp; career-focused learning designed to help you develop new Technology and marketing skills, grow your confidence &amp; also prepare for professional opportunities.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8 sm:mb-10 w-full animate-[fadeInUp_1.3s_ease-out]">
              <a 
                href="#courses"
                className="bg-brand hover:bg-brand-light text-white font-bold py-3.5 sm:py-4 px-8 rounded-full shadow-[0_10px_25px_rgba(38,34,98,0.25)] hover:shadow-[0_15px_30px_rgba(38,34,98,0.35)] transition-all transform hover:-translate-y-0.5 flex items-center gap-2.5 text-sm sm:text-base cursor-pointer"
              >
                <span>Explore Your Path</span>
                <ArrowRight size={18} />
              </a>
              <a 
                href="tel:+918754281434"
                className="bg-white hover:bg-gray-50 text-brand font-bold py-3.5 sm:py-4 px-7 rounded-full border border-gray-200 shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5 flex items-center gap-2.5 text-sm sm:text-base"
              >
                <Phone size={18} className="text-brand" />
                <span>Talk to Our Team</span>
                <span className="text-xs text-gray-500 font-semibold">(+91 8754281434)</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-8 text-left w-full animate-[fadeInUp_1.4s_ease-out]">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-brand text-white flex items-center justify-center font-bold text-[10px]">99%</div>
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-brand-light text-white flex items-center justify-center font-bold text-[10px]">10K</div>
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-indigo-500 text-white flex items-center justify-center font-bold text-[10px]">4.9★</div>
                </div>
                <div>
                  <div className="flex items-center text-amber-400 gap-0.5 text-xs">
                    {'★★★★★'}
                    <span className="font-bold text-gray-800 ml-1">4.9/5</span>
                  </div>
                  <span className="text-[11px] text-gray-500 font-semibold">10,000+ Students Trained</span>
                </div>
              </div>

              <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50/80 border border-indigo-100/80 text-xs sm:text-sm font-bold text-gray-800 shadow-sm">
                <CheckCircle2 size={15} className="text-brand shrink-0" />
                <span>30% Theory</span>
                <span className="text-indigo-300">·</span>
                <span className="text-brand font-black">70% Practical</span>
              </div>
            </div>

          </div>

          {/* Right Column: Generated Studying Student Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-8 lg:mt-0">
            {/* Ambient circular backdrop glow */}
            <div className="absolute w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-tr from-brand/20 via-brand-light/15 to-indigo-100/50 filter blur-3xl -z-10 pointer-events-none"></div>

            {/* Decorative Orbit Ring */}
            <div className="absolute w-[270px] h-[270px] sm:w-[380px] sm:h-[380px] rounded-full border border-brand/15 border-dashed animate-[spin_50s_linear_infinite] -z-10 pointer-events-none"></div>

            {/* Student Visual Container */}
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] mx-auto flex items-end justify-center p-2 group">
              <div className="relative z-10 rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(38,34,98,0.18)] border-4 border-white bg-gradient-to-b from-indigo-50/50 to-white">
                <img 
                  src="/hero-student.png" 
                  alt="Upsera Student Studying" 
                  className="w-full h-auto max-h-[440px] sm:max-h-[480px] object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Floating Badge 1 - Top Left */}
              <div className="absolute top-6 -left-3 sm:-left-4 z-20 bg-white/95 backdrop-blur-md py-2.5 px-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5 animate-float">
                <div className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center font-bold">
                  <Laptop size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-black text-brand uppercase tracking-wider">Live Projects</p>
                  <p className="text-[10px] text-gray-500">Industry-Grade Work</p>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Right */}
              <div className="absolute bottom-6 -right-3 sm:-right-4 z-20 bg-white/95 backdrop-blur-md py-2.5 px-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5 animate-float-delayed">
                <div className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center font-bold">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-black text-gray-900 uppercase tracking-wider">Job Ready</p>
                  <p className="text-[10px] text-gray-500">Placement Assistance</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>



      {/* About Us Section - Modern 2-Column Experience */}
      <section id="about" className="pt-10 pb-8 md:pt-12 md:pb-10 px-6 sm:px-8 md:px-12 relative z-10 bg-gradient-to-b from-white via-indigo-50/30 to-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles size={13} className="text-brand-light" />
              <span>ABOUT UPSERA ACADEMY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand tracking-tight mb-2.5">
              Empowering Careers Through{' '}
              <span className="text-brand-light">Practical Skill Building</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed">
              Bridging the gap between traditional education and high-growth digital industry demands.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Who We Are Card & Key Pillars */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              
              {/* Who We Are Card */}
              <div className="bg-white rounded-[32px] p-8 sm:p-10 shadow-[0_15px_40px_rgba(38,34,98,0.06)] border border-indigo-100/80">
                <h3 className="text-2xl sm:text-3xl font-black text-brand mb-4">
                  Who We Are
                </h3>
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6 font-normal">
                  <strong className="text-brand font-bold">Upsera Academy</strong> is a skill development and professional training institute focused on preparing learners for opportunities in the digital and technology industries. We offer practical training in <span className="text-brand font-semibold">Digital Marketing, Full Stack Development, Video Editing, App Development, Personal Branding, UI/UX Design, and Graphic Design</span>.
                </p>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  We believe quality education should be accessible, which is why we offer career-focused courses at affordable fees without compromising on learning standards. With experienced trainers, individual guidance, career development sessions, and placement support, we help learners build professional skills, confidence, and readiness for industry opportunities.
                </p>
              </div>

              {/* 3 Key Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-lg transition min-h-[125px] flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-black text-sm mb-2 shadow-sm">
                    70%
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm mb-1">Practical Lab</h5>
                    <p className="text-xs text-gray-500 leading-snug">Production projects &amp; live tasks.</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-lg transition min-h-[125px] flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-xl bg-brand-light text-white flex items-center justify-center font-black text-sm mb-2 shadow-sm">
                    1:1
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm mb-1">Personal Guidance</h5>
                    <p className="text-xs text-gray-500 leading-snug">Dedicated mentors &amp; doubt clearing.</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-lg transition min-h-[125px] flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-black text-sm mb-2 shadow-sm">
                    100%
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm mb-1">Placement Help</h5>
                    <p className="text-xs text-gray-500 leading-snug">Resume building &amp; mock interviews.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Tall Student Photo */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              
              {/* Photo Card with Natural Height and Floating Badges */}
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="absolute -inset-4 bg-gradient-to-r from-brand/20 to-brand-light/20 rounded-[36px] blur-2xl -z-10 pointer-events-none"></div>

                <div className="relative rounded-[32px] overflow-hidden shadow-2xl border-4 border-white h-[460px] sm:h-[500px] bg-slate-900 group">
                  <img 
                    src="/about-hero-girl.jpg" 
                    alt="Upsera Student Learning" 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/20 to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <p className="text-xs uppercase font-bold tracking-widest text-indigo-200 mb-1">REAL SKILLS FOR THE REAL WORLD</p>
                    <h4 className="text-xl sm:text-2xl font-black">Interactive Learning &amp; Mentorship</h4>
                  </div>
                </div>

                {/* Floating Badge 1 - Top Left */}
                <div className="absolute -top-5 -left-4 sm:-left-6 bg-white py-3 px-4 sm:px-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 animate-float">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-black text-lg shadow-sm">
                    ✓
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-base leading-tight">10,000+</p>
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Students Trained</p>
                  </div>
                </div>

                {/* Floating Badge 2 - Bottom Right */}
                <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white py-3 px-4 sm:px-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 animate-float-delayed">
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shadow-sm">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-base leading-tight">100% Support</p>
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Career Guidance</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Explore Our Courses Section - Interactive Animated Deck & Bento Matrix */}
      <section id="courses" className="pt-8 pb-14 md:pt-10 md:pb-18 px-4 sm:px-6 md:px-12 relative z-10 bg-gradient-to-b from-white via-slate-50/60 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs md:text-sm font-black uppercase tracking-wider text-brand bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-full inline-flex items-center gap-2 mb-3 shadow-xs">
              <Sparkles size={14} className="text-brand-light animate-pulse" />
              <span>CAREER ACCELERATION TRACKS</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand mb-3 tracking-tight">
              Explore Our <span className="bg-gradient-to-r from-brand via-brand-light to-indigo-600 bg-clip-text text-transparent">Courses</span>
            </h2>
            <p className="text-lg sm:text-xl font-bold text-brand-light mb-2">
              Build Practical Skills. Create Corporate Opportunities.
            </p>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Choose your career track, explore hands-on curriculums, and master in-demand tools through 70% practical drills.
            </p>
          </div>

          {/* Animated Ribbon Ticker */}
          <div className="w-full overflow-hidden py-2.5 mb-10 bg-brand/5 border-y border-brand/10 rounded-2xl relative">
            <div className="animate-marquee-left flex items-center gap-8 text-xs font-bold text-brand/80 whitespace-nowrap uppercase tracking-wider">
              <span>✦ 70% Practical Labs</span>
              <span>✦ Real Client Meta &amp; Google Ad Budgets</span>
              <span>✦ Production MERN Cloud Apps</span>
              <span>✦ Figma Design Systems</span>
              <span>✦ Android &amp; Flutter Mobile Apps</span>
              <span>✦ Personal Branding &amp; Strategy</span>
              <span>✦ 120+ Corporate Hiring Network</span>
              <span>✦ 70% Practical Labs</span>
              <span>✦ Real Client Meta &amp; Google Ad Budgets</span>
              <span>✦ Production MERN Cloud Apps</span>
              <span>✦ Figma Design Systems</span>
            </div>
          </div>

{/* Interactive Split-Stage Career Studio (Zero Cards! Perfect Equal Height, Zero Scrollers) */}
          <div 
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch"
            onMouseEnter={() => setIsCourseStudioPaused(true)}
            onMouseLeave={() => setIsCourseStudioPaused(false)}
          >
            {/* Left Rail: 7 Tracks Compact Navigator (Zero Scroller! Matches Right Stage Height Exactly) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-1.5 sm:gap-2 h-full select-none">
              {coursesData.map((c) => {
                const isActive = c.id === activeCourse.id;
                const IconComponent = c.icon;
                return (
                  <div
                    key={c.id}
                    onClick={() => setActiveCourseId(c.id)}
                    onMouseEnter={() => setActiveCourseId(c.id)}
                    className={`px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-between gap-2.5 w-full flex-1 min-h-0 group relative ${
                      isActive
                        ? 'bg-brand text-white shadow-xl shadow-brand/25 ring-2 ring-brand/20'
                        : 'bg-white hover:bg-slate-50 text-gray-800 border border-gray-150 hover:border-brand/40 shadow-xs'
                    }`}
                  >
                    {/* Left Active Glow Indicator Strip */}
                    <div className={`w-1 h-6 rounded-full shrink-0 transition-all duration-300 ${
                      isActive ? 'bg-indigo-300' : 'bg-transparent group-hover:bg-brand/30'
                    }`} />

                    {/* Course Icon & Big Main Title Only (No small subtitle or track pills) */}
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive 
                          ? 'bg-white/20 text-white shadow-sm' 
                          : 'bg-indigo-50/80 text-brand group-hover:bg-brand group-hover:text-white'
                      }`}>
                        <IconComponent size={20} strokeWidth={2.2} />
                      </div>

                      <h4 className={`font-black text-sm sm:text-base md:text-[15.5px] leading-snug truncate tracking-tight ${
                        isActive ? 'text-white' : 'text-gray-900 group-hover:text-brand'
                      }`}>
                        {c.title}
                      </h4>
                    </div>

                    {/* Right Arrow Indicator */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0 ${
                      isActive
                        ? 'bg-white text-brand shadow-sm'
                        : 'text-gray-300 group-hover:text-brand group-hover:translate-x-0.5'
                    }`}>
                      <ArrowRight size={14} className={isActive ? 'font-bold' : ''} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Stage: Cinematic Grand Program Showcase (Locked to Equal Height) */}
            <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 bg-white relative h-full justify-between">
              {/* Top Half: Cinematic Hero Banner */}
              <div className="relative h-[220px] sm:h-[250px] w-full overflow-hidden bg-slate-900 shrink-0">
                <img
                  key={activeCourse.id}
                  src={activeCourse.image}
                  alt={activeCourse.title}
                  className="w-full h-full object-cover object-center transform scale-102 hover:scale-106 transition-transform duration-700 ease-out"
                />

                {/* Dark Scrim Gradients for Crisp Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#110e38] via-[#110e38]/70 via-50% to-black/35 pointer-events-none" />

                {/* Floating Top Header on Image */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[10.5px] font-mono font-bold px-3 py-1 rounded-full border border-white/20 shadow">
                      TRACK {activeCourse.track} / 07
                    </span>
                    <span className="bg-brand/90 backdrop-blur-md text-white text-[10.5px] font-bold px-3 py-1 rounded-full border border-indigo-300/30 shadow">
                      {activeCourse.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-black/60 backdrop-blur-md text-slate-200 text-[10.5px] font-semibold px-3 py-1 rounded-full border border-white/20 hidden sm:inline">
                      {activeCourse.mode}
                    </span>
                    {/* Compact Integrated Track Navigation Arrows */}
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md rounded-full p-0.5 border border-white/20 shadow">
                      <button
                        onClick={(e) => { e.stopPropagation(); handlePrevCourse(); }}
                        aria-label="Previous track"
                        className="w-7 h-7 rounded-full hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleNextCourse(); }}
                        aria-label="Next track"
                        className="w-7 h-7 rounded-full hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Overlay Text on Image */}
                <div className="absolute bottom-3.5 left-5 right-5 z-10 text-white">
                  <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
                    <Sparkles size={13} className="text-indigo-300" />
                    <span>{activeCourse.tagline}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-md">
                    {activeCourse.title}
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-[13px] line-clamp-2 mt-1 leading-relaxed max-w-xl">
                    {activeCourse.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Half: Interactive Program Curriculum & Practical Lab Breakdown */}
              <div className="bg-gradient-to-b from-[#110e38] to-[#171342] text-white p-4 sm:p-5 flex flex-col justify-between flex-1">
                {/* 4 Practical Modules Breakdown (Clean 2x2 Grid) */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/10">
                    <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-indigo-200 flex items-center gap-1.5">
                      <Layers size={12} className="text-indigo-300" />
                      Core Practical Modules
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      4 Hands-On Units
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeCourse.topics.map((topic, i) => (
                      <div 
                        key={i} 
                        className="flex items-start gap-2 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                      >
                        <div className="w-4 h-4 rounded-full bg-brand-light text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                          ✓
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white leading-tight truncate">
                            {topic}
                          </p>
                          <p className="text-[10px] text-indigo-200 mt-0.5 truncate">
                            Industry lab drilling &amp; portfolio artifact
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practical Capstone Outcome Banner */}
                <div className="mb-3.5 p-2.5 sm:p-3 rounded-xl bg-gradient-to-r from-brand/60 to-indigo-900/60 border border-indigo-400/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-white text-brand flex items-center justify-center font-black shrink-0 shadow-sm text-xs">
                      ★
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9.5px] font-black uppercase tracking-wider text-indigo-200">
                        PRACTICAL CAPSTONE DELIVERABLE
                      </p>
                      <p className="text-xs sm:text-[13px] font-bold text-white truncate">
                        {activeCourse.outcome}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-200 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10 hidden sm:inline shrink-0">
                    70% Lab Drilling
                  </span>
                </div>

                {/* Quick Track Specs Strip */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-white/10 mb-3.5 text-center text-xs">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 block">Duration</span>
                    <span className="font-black text-white text-xs">{activeCourse.duration}</span>
                  </div>
                  <div className="border-x border-white/10">
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 block">Training Mode</span>
                    <span className="font-black text-white text-xs">{activeCourse.mode}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 block">Placement</span>
                    <span className="font-black text-indigo-200 text-xs">100% Support</span>
                  </div>
                </div>

                {/* Direct Action CTA Strip */}
                <div className="flex flex-col sm:flex-row items-center gap-2.5">
                  <button
                    onClick={() => handleEnrollInCourse(activeCourse.title)}
                    className="w-full sm:flex-1 bg-white hover:bg-indigo-50 text-brand font-black py-3 px-5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer group/cta"
                  >
                    <span>Enroll in {activeCourse.title}</span>
                    <ArrowRight size={15} className="transform group-cta:translate-x-1.5 transition-transform" />
                  </button>

                  <Link
                    to="/course"
                    className="w-full sm:w-auto px-4 py-3 rounded-xl border border-white/20 hover:border-white text-slate-200 hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Full Curriculum</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Syllabus CTA Link */}
          <div className="mt-14 text-center pt-8 border-t border-gray-200/80">
            <Link 
              to="/course"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-brand hover:text-white text-brand border-2 border-brand/20 px-8 py-3.5 rounded-full font-black text-sm sm:text-base shadow-sm hover:shadow-md transition-all group"
            >
              <span>Explore In-Depth Course Curriculum &amp; Modules</span>
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories Section - Full Width Edge-to-Edge & Compact Height (Upsera Navy & Indigo Theme) */}
      <section className="w-full py-10 md:py-14 px-4 sm:px-6 md:px-12 relative z-10 bg-gradient-to-b from-[#110e38] via-[#1a154d] to-[#0d0a2b] text-white border-y border-white/10 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-indigo-200 bg-white/10 px-3.5 py-1 rounded-full inline-block mb-2 border border-white/15 shadow-xs">
              ★ VERIFIED PLACEMENT SUCCESS &amp; REELS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-1.5 text-white tracking-tight leading-tight">
              Meet Our Recently Placed <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-300">Achievers</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Real learners who upgraded their capabilities, built production projects, and launched rewarding careers.
            </p>

            {/* Trust Stats Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-3 pt-2.5 border-t border-white/10 text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-indigo-400" /> 10,000+ Students Trained</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-indigo-400" /> 100% Placement Support</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-indigo-400" /> 120+ Hiring Partners</span>
            </div>
          </div>

          {/* Slider Controls Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 px-1">
            <div className="flex items-center gap-2 text-xs text-indigo-200 font-bold">
              <Sparkles size={14} className="text-indigo-300 animate-pulse" />
              <span>Explore all {successStoriesData.length} achiever video reels (Infinite Loop)</span>
            </div>
            
            {/* Prev / Next Slider Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevVideo}
                aria-label="Previous video story"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-indigo-500 hover:text-white hover:border-indigo-400 text-white border border-white/20 flex items-center justify-center shadow-md transition-all duration-200 active:scale-95 cursor-pointer backdrop-blur-md"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNextVideo}
                aria-label="Next video story"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-indigo-500 hover:text-white hover:border-indigo-400 text-white border border-white/20 flex items-center justify-center shadow-md transition-all duration-200 active:scale-95 cursor-pointer backdrop-blur-md"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Reel Video Cards Slider with Seamless Infinite Wrap */}
          <div 
            className="relative overflow-hidden py-1"
            onMouseEnter={() => setIsVideoPaused(true)}
            onMouseLeave={() => setIsVideoPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left & Right Gradient Fade Masks (Visible on mobile/tablet during swipe) */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-8 bg-gradient-to-r from-[#110e38] to-transparent z-20 lg:hidden" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-8 bg-gradient-to-l from-[#0d0a2b] to-transparent z-20 lg:hidden" />

            {/* Slider Track: Exactly 4 Cards on Desktop (lg:) with Smooth Infinite Transition */}
            <div
              ref={videoTrackRef}
              onTransitionEnd={handleVideoTransitionEnd}
              style={{
                transform: `translateX(-${(currentVideoIndex % (extendedSuccessStories.length - 3)) * videoStepWidth}px)`,
                transition: isVideoTransitionEnabled ? 'transform 600ms cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
                willChange: 'transform'
              }}
              className="flex gap-4 sm:gap-6 py-2 select-none"
            >
              {extendedSuccessStories.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setActiveVideo(item)}
                  className="w-[80vw] sm:w-[calc((100%-24px)/2)] md:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)] shrink-0 h-[360px] sm:h-[390px] rounded-2xl overflow-hidden relative shadow-xl border border-white/15 hover:border-indigo-400/80 group cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(54,48,138,0.4)] flex flex-col justify-between"
                >
                  {/* Student Portrait Image: object-top ensures face is always clearly visible */}
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-106 transition-transform duration-700 ease-out" 
                  />

                  {/* Gradient Scrim Overlay: Top and face area are clear, bottom is shaded for high legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-45% to-black/20 group-hover:via-black/35 transition-all duration-300 pointer-events-none" />

                  {/* Top Floating Bar */}
                  <div className="relative z-10 p-3 sm:p-3.5 flex items-center justify-between">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-[10.5px] font-bold px-2.5 py-0.5 rounded-full border border-white/20 shadow">
                      {item.tag}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={11} className="fill-white text-white ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Details Overlay with Clean White & Navy Play Button */}
                  <div className="relative z-10 p-3.5 sm:p-4 pt-5 bg-gradient-to-t from-black via-black/95 to-transparent">
                    <span className="inline-block text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-indigo-200 bg-brand-light/80 px-2.5 py-0.5 rounded-full mb-1 border border-indigo-400/30">
                      {item.track}
                    </span>
                    <h4 className="text-white font-black text-base sm:text-lg leading-tight drop-shadow-md mb-0.5">
                      {item.name}
                    </h4>
                    <p className="text-indigo-200 text-[11px] sm:text-xs font-semibold mb-1">
                      {item.role} · <span className="text-white/80 font-normal">{item.company}</span>
                    </p>
                    <p className="text-slate-300 text-[10.5px] sm:text-[11px] italic line-clamp-2 leading-relaxed bg-white/5 backdrop-blur-xs p-1.5 rounded-lg border border-white/5 mb-2.5">
                      "{item.quote}"
                    </p>
                    
                    {/* Bottom Action Bar: Watch Story text + Sleek White & Navy Play Button */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/15">
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-indigo-300 font-bold group-hover:text-white transition-colors">
                        <span>Watch placement story</span>
                        <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white text-brand flex items-center justify-center shadow-[0_2px_12px_rgba(255,255,255,0.35)] group-hover:scale-110 group-hover:bg-indigo-50 transition-all duration-300 shrink-0">
                        <Play size={13} className="fill-brand ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 text-center text-[11px] sm:text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <Sparkles size={14} className="text-indigo-400" />
            <span>Click any video card or play icon to watch their verified placement interview &amp; career journey.</span>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 bg-black/80 z-[300] flex items-center justify-center p-4" onClick={() => setActiveVideo(null)}>
          <div className="bg-slate-900 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl border border-slate-700 relative" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white text-base">{activeVideo.name}</h4>
                <p className="text-xs text-indigo-300">{activeVideo.role}</p>
              </div>
              <button 
                onClick={() => setActiveVideo(null)}
                className="text-gray-400 hover:text-white bg-slate-800 p-2 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>
            <div className="aspect-[9/16] max-h-[70vh] w-full bg-black">
              <iframe 
                className="w-full h-full"
                src={activeVideo.videoUrl} 
                title={activeVideo.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Milestones Counter Banner */}
      <section className="py-12 md:py-16 px-6 md:px-12 relative z-10">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-brand via-[#36308a] to-brand text-white rounded-[32px] md:rounded-[48px] p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-8">
            <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-200 bg-white/10 px-4 py-1.5 rounded-full inline-block border border-white/15">
              MILESTONES
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white">Our Impact in Numbers</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1">1.5M+</div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Trained Professionals</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-indigo-200 mb-1">25K+</div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Placed Professionals</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1">1200+</div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Industrial Projects</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1">50+</div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Presence Across Regions</p>
            </div>
            <div className="pt-4 md:pt-0 col-span-2 md:col-span-1">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-indigo-200 mb-1">120+</div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Corporate Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Upsera Academy? - Circular Hub & Orbital Ecosystem */}
      <section className="py-16 md:py-24 px-6 md:px-12 relative z-10 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-full inline-block mb-3">
              ★ YOUR CAREER ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Why Choose <span className="text-brand">Upsera Academy?</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
              At Upsera Academy, we combine practical learning, modern digital skills, and career-focused guidance to help you prepare for opportunities in technology, marketing, and creative industries.
            </p>
          </div>

          {/* Circular Orbital Architecture */}
          <div className="relative mb-16">
            {/* Background Orbital Rings (Desktop) */}
            <div className="hidden lg:block absolute inset-0 m-auto w-[620px] h-[620px] rounded-full border-2 border-dashed border-brand/15 pointer-events-none"></div>
            <div className="hidden lg:block absolute inset-0 m-auto w-[420px] h-[420px] rounded-full border border-brand/10 pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left 3 Cards (Surrounding Left) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* 01. Hands-On Practical Training */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer lg:text-right flex flex-col lg:items-end">
                  <div className="flex items-center gap-3 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <Laptop size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      01
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    Hands-On Practical Training
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Learn by doing with 70% practical exercises, live code drills, and real-world tasks that build confidence.
                  </p>
                </div>

                {/* 02. Placement Support */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer lg:text-right flex flex-col lg:items-end">
                  <div className="flex items-center gap-3 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <Briefcase size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      02
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    Placement Support
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Direct recruitment with 120+ hiring partners, mock HR interviews, and professional profile optimization.
                  </p>
                </div>

                {/* 03. Expert Trainer Guidance */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer lg:text-right flex flex-col lg:items-end">
                  <div className="flex items-center gap-3 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <Users size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      03
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    Expert Trainer Guidance
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Learn from active industry practitioners with daily 1-on-1 doubt clearance and line-by-line feedback.
                  </p>
                </div>
              </div>

              {/* Center Circle Hub */}
              <div className="lg:col-span-4 flex items-center justify-center my-4 lg:my-0">
                <div className="relative flex items-center justify-center">
                  {/* Outer Pulsing Glow Ring */}
                  <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-brand/10 animate-ping opacity-20 pointer-events-none"></div>
                  <div className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-brand/10 blur-xl pointer-events-none"></div>
                  <div className="absolute -inset-4 rounded-full border-2 border-dashed border-brand/30 animate-[spin_40s_linear_infinite] pointer-events-none"></div>

                  {/* Main Central Circle */}
                  <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-full bg-gradient-to-tr from-brand via-[#36308a] to-brand text-white flex flex-col items-center justify-center text-center p-6 shadow-2xl border-4 border-white relative z-10 transition-transform hover:scale-105 duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-2.5 backdrop-blur-sm border border-white/20">
                      <GraduationCap size={24} className="text-white" />
                    </div>
                    <div className="text-lg sm:text-xl font-black tracking-tight leading-tight">
                      UPSERA
                    </div>
                    <div className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-indigo-200 mt-0.5">
                      Advantage Hub
                    </div>
                    <div className="mt-3 inline-block bg-white/20 text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-full border border-white/25">
                      6 Core Pillars
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 3 Cards (Surrounding Right) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* 04. AI-Powered Learning */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <Sparkles size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      04
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    AI-Powered Learning
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Explore modern AI tools and smart workflows across development, marketing, and creative production to accelerate your output.
                  </p>
                </div>

                {/* 05. Industry-Relevant Skills */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <TrendingUp size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      05
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    Industry-Relevant Skills
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Develop in-demand practical capabilities across MERN, UI/UX design, modern SEO, and digital marketing.
                  </p>
                </div>

                {/* 06. Project-Based Learning */}
                <div className="bg-white p-6 rounded-2xl border border-brand/15 shadow-xs hover:border-brand/40 hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20 group-hover:scale-110 transition-transform">
                      <Layers size={22} />
                    </div>
                    <span className="text-xs font-black text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      06
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-brand transition-colors mb-1.5">
                    Project-Based Learning
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Build your portfolio with practical assignments, verified GitHub repos, and client-grade live projects.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Action Button */}
          <div className="text-center">
            <a 
              href="#enroll"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white font-bold py-3.5 px-8 rounded-full shadow-lg shadow-brand/25 transition-all transform hover:-translate-y-1"
            >
              <span>Start Your Learning Journey</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Placement Support & Career Guidance - Animated Horizontal Pathway (Zero Boxes, Open Clean Stage) */}
      <section 
        className="py-16 md:py-24 px-6 md:px-12 relative z-10 bg-white overflow-hidden"
        onMouseEnter={() => setIsPlacementPaused(true)}
        onMouseLeave={() => setIsPlacementPaused(false)}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-full inline-block mb-3">
              ★ RECRUITMENT ACCELERATOR
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Placement Support &amp; <span className="text-brand">Career Guidance</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
              At Upsera Academy, learning doesn't stop with course completion. Explore our 6-phase career pathway designed to transition you seamlessly from classroom to corporate employment.
            </p>
          </div>

          {/* Animated Horizontal Stepper Line (Clean Nodes, Zero Boxes) */}
          <div className="relative mb-14 px-2 sm:px-6">
            {/* Background Line Track - Exactly vertically centered with the circle icons */}
            <div className="absolute top-2 left-8 right-8 h-12 sm:h-14 flex items-center z-0 hidden sm:flex pointer-events-none">
              <div className="w-full h-1 bg-gray-200/80 rounded-full relative">
                {/* Animated Filled Progress Line */}
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand via-[#36308a] to-brand rounded-full transition-all duration-700"
                  style={{ width: `${(activePlacementStage / (placementStages.length - 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* 6 Step Nodes */}
            <div className="flex items-start justify-between relative z-10 overflow-x-auto no-scrollbar gap-4 sm:gap-0 py-2">
              {placementStages.map((stage, idx) => {
                const isActive = activePlacementStage === idx;
                const isPast = activePlacementStage > idx;
                const Icon = stage.icon;
                return (
                  <button
                    key={stage.num}
                    onClick={() => setActivePlacementStage(idx)}
                    onMouseEnter={() => {
                      setActivePlacementStage(idx);
                      setIsPlacementPaused(true);
                    }}
                    className="flex flex-col items-center group cursor-pointer flex-shrink-0 focus:outline-hidden text-center"
                  >
                    {/* Circle Node */}
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                      isActive
                        ? 'bg-brand text-white scale-110 shadow-xl shadow-brand/30 ring-4 ring-brand/15'
                        : isPast
                        ? 'bg-indigo-50 text-brand border-2 border-brand/40'
                        : 'bg-white text-gray-400 border-2 border-gray-200 hover:border-brand/40 hover:text-brand'
                    }`}>
                      <Icon size={20} strokeWidth={2.2} />
                      {isActive && (
                        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-light border-2 border-white ring-2 ring-brand-light/30 animate-pulse"></span>
                      )}
                    </div>

                    {/* Node Text */}
                    <div className="mt-2.5">
                      <span className={`text-[11px] font-black tracking-wider block ${
                        isActive ? 'text-brand' : 'text-gray-400'
                      }`}>
                        Stage {stage.num}
                      </span>
                      <span className={`text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors block ${
                        isActive ? 'text-gray-950 font-black' : 'text-gray-500 group-hover:text-brand'
                      }`}>
                        {stage.shortTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Dynamic Showcase (No Boxes, Pure Clean Typography & Hero Graphic) */}
          {(() => {
            const currStage = placementStages[activePlacementStage];
            const CurrIcon = currStage.icon;
            return (
              <div key={currStage.num} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[340px] pt-4 animate-[fadeIn_0.25s_ease-out]">
                
                {/* Left: Stage Information */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-black uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 px-3.5 py-1 rounded-full inline-block">
                      PHASE {currStage.num} OF 06
                    </span>
                    <span className="text-xs font-bold text-gray-400">
                      • {currStage.tagline}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-950 mb-4 tracking-tight leading-tight">
                    {currStage.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-6 max-w-xl">
                    {currStage.desc}
                  </p>

                  {/* Highlights Bullet List (Zero Boxes) */}
                  <div className="space-y-3 mb-8">
                    {currStage.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-gray-800">
                        <div className="w-5 h-5 rounded-full bg-indigo-50 text-brand flex items-center justify-center flex-shrink-0 text-xs font-black">
                          ✓
                        </div>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Manual Arrow Controls + Live Auto-cycle Indicator */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActivePlacementStage(prev => (prev - 1 + placementStages.length) % placementStages.length)}
                      className="w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:text-brand hover:border-brand flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                      aria-label="Previous Stage"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setActivePlacementStage(prev => (prev + 1) % placementStages.length)}
                      className="w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:text-brand hover:border-brand flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                      aria-label="Next Stage"
                    >
                      <ChevronRight size={20} />
                    </button>
                    <span className="text-xs text-gray-400 font-medium ml-2">
                      Auto-advancing every 4.5s • Hover to pause
                    </span>
                  </div>
                </div>

                {/* Right: Floating Hero Graphic Node */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative w-full max-w-sm flex flex-col items-center text-center p-6">
                    {/* Ambient Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand/10 via-indigo-100/50 to-transparent rounded-full filter blur-3xl pointer-events-none"></div>

                    {/* Floating Brand Orb */}
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-brand via-[#36308a] to-brand text-white flex items-center justify-center shadow-2xl shadow-brand/25 relative z-10 mb-5 transform transition-transform hover:scale-105 duration-300">
                      <CurrIcon size={46} strokeWidth={2} />
                    </div>

                    <div className="relative z-10">
                      <div className="text-4xl sm:text-5xl font-black text-brand tracking-tight mb-1">
                        {currStage.metric.value}
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-gray-500 mb-5">
                        {currStage.metric.label}
                      </div>
                      <a
                        href="#enroll"
                        className="inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white text-sm font-bold py-3 px-7 rounded-full shadow-lg shadow-brand/25 transition-all hover:scale-105"
                      >
                        <span>Join Placement Batch</span>
                        <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            );
          })()}

        </div>
      </section>

      {/* Hiring Partners & Companies our Students work In - Dual Row Infinite Animated Marquee */}
      <section className="py-16 md:py-24 px-6 md:px-12 relative z-10 bg-gradient-to-b from-white via-slate-50/60 to-white overflow-hidden">
        {/* Ambient Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-full inline-block mb-3">
            ★ 120+ RECRUITMENT NETWORKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3 tracking-tight">
            Companies our <span className="text-brand">Students work In</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From high-growth SaaS unicorns to Fortune 500 consulting enterprises, Upsera alumni are recruited by top technology employers.
          </p>
        </div>

        {/* Dual Marquee Container with Left and Right Gradient Fade Masks */}
        <div className="relative w-full overflow-hidden space-y-4 sm:space-y-5 py-2">
          {/* Side Fading Gradient Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-44 bg-gradient-to-r from-white via-white/80 to-transparent z-20"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-44 bg-gradient-to-l from-white via-white/80 to-transparent z-20"></div>

          {/* Row 1: Marquee moving Right to Left */}
          <div className="animate-marquee-left flex items-center gap-4 sm:gap-6">
            {[...hiringPartnersRow1, ...hiringPartnersRow1].map((partner, idx) => (
              <div 
                key={idx}
                className="flex-shrink-0 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-brand/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group cursor-pointer"
              >
                {partner.logo}
                <div className="hidden sm:flex flex-col text-left border-l border-slate-200 pl-3">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{partner.sector}</span>
                  <span className="text-[11px] font-extrabold text-brand flex items-center gap-1">
                    <CheckCircle2 size={11} /> {partner.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Marquee moving Left to Right (Reverse direction) */}
          <div className="animate-marquee-right flex items-center gap-4 sm:gap-6">
            {[...hiringPartnersRow2, ...hiringPartnersRow2].map((partner, idx) => (
              <div 
                key={idx}
                className="flex-shrink-0 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-brand/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group cursor-pointer"
              >
                {partner.logo}
                <div className="hidden sm:flex flex-col text-left border-l border-slate-200 pl-3">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{partner.sector}</span>
                  <span className="text-[11px] font-extrabold text-brand flex items-center gap-1">
                    <CheckCircle2 size={11} /> {partner.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-bold text-gray-600">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-brand-light" />
            <span>120+ Active Hiring Partners</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-brand-light" />
            <span>Dedicated Campus Interview Drives</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-brand-light" />
            <span>Alumni at Fortune 500 &amp; Tech Startups</span>
          </span>
        </div>
      </section>

      {/* Certification Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 relative z-10 bg-gradient-to-b from-white via-indigo-50/30 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand bg-brand/10 border border-brand/15 px-4 py-1.5 rounded-full inline-block mb-3">
                CERTIFICATION
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand mb-6 leading-tight">
                Get Advanced Industry-Recognized Certification
              </h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 font-normal">
                Our Advanced-Level Certification is designed to validate your knowledge, strengthen your professional skills, and demonstrate your ability to apply advanced concepts in real-world projects. Through practical learning and industry-focused training, Upsera Academy helps you build expertise, enhance your professional profile, and prepare for greater career opportunities.
              </p>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                You'll receive a certificate proving your industry readiness. Just complete your projects and pass the pre-placement assessment. This certification validates your skills and prepares you for real-world roles across:
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  'Digital Marketing', 'Full Stack Development', 'Video Editing', 'App Development',
                  'Personal Branding', 'UI/UX Design', 'Graphic Design'
                ].map((skill, i) => (
                  <span key={i} className="text-xs font-bold bg-white border border-brand/20 text-brand px-3 py-1.5 rounded-lg shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>

              <a 
                href="#enroll" 
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white font-bold py-3.5 px-8 rounded-full shadow-lg transition"
              >
                <span>Get Certified With Us</span>
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Right Certificate Card Preview */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(38,34,98,0.15)] border-4 border-amber-300/40 relative">
                {/* Gold Seal Graphic */}
                <div className="absolute top-6 right-6 w-16 h-16 pointer-events-none">
                  <img src={sealImg} alt="Official Seal" className="w-full h-full object-contain drop-shadow-md" />
                </div>

                <div className="border-2 border-dashed border-brand/20 rounded-2xl p-6 text-center">
                  <img src="/logo.png" alt="Upsera" className="h-10 mx-auto mb-3 object-contain" />
                  <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-1">CERTIFICATE OF EXCELLENCE</p>
                  <h4 className="text-xl font-black text-brand mb-2">Advanced Professional Diploma</h4>
                  <p className="text-xs text-gray-500 mb-6 italic">This is proudly awarded to validate mastery in practical digital skills &amp; industry projects.</p>

                  <div className="w-3/4 h-px bg-gray-200 mx-auto mb-6"></div>

                  <div className="grid grid-cols-2 gap-4 text-left text-xs">
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase font-bold">Verification ID</span>
                      <span className="font-mono font-bold text-brand">UPS-2026-ADV89</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase font-bold">Curriculum Model</span>
                      <span className="font-bold text-gray-800">30% Theory · 70% Lab</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials - World-Class Dual Row Flowing Wall of Love */}
      <section className="py-20 md:py-28 relative z-10 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 text-center mb-12 md:mb-14">
          {/* Aggregate Rating Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span className="flex text-amber-400">
              <Star size={13} className="fill-current" />
              <Star size={13} className="fill-current" />
              <Star size={13} className="fill-current" />
              <Star size={13} className="fill-current" />
              <Star size={13} className="fill-current" />
            </span>
            <span className="text-gray-700 font-extrabold">4.9 / 5.0 Rating</span>
            <span className="text-gray-300">·</span>
            <span className="text-brand font-bold">1,200+ Graduates</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand tracking-tight mb-4">
            Loved by Learners,{' '}
            <span className="bg-gradient-to-r from-brand to-indigo-600 bg-clip-text text-transparent">
              Hired by Industry
            </span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Read genuine experiences and career transformations from graduates who built real-world skills with Upsera Academy.
          </p>

          {/* Quick Credibility Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-6 text-xs font-semibold text-gray-600">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200/80 shadow-xs">
              <CheckCircle2 size={13} className="text-brand-light" /> 94% Placement Rate
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200/80 shadow-xs">
              <CheckCircle2 size={13} className="text-brand-light" /> 120+ Hiring Network
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200/80 shadow-xs">
              <CheckCircle2 size={13} className="text-brand-light" /> 100% Practical Labs
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200/80 shadow-xs">
              <CheckCircle2 size={13} className="text-brand-light" /> Verified Alumni
            </span>
          </div>
        </div>

        {/* Dual-Row Flowing Marquee Track */}
        <div className="relative w-full overflow-hidden py-3 space-y-6 testimonials-marquee-container">
          {/* Smooth Edge Gradient Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-40 bg-gradient-to-r from-white via-white/80 to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-40 bg-gradient-to-l from-white via-white/80 to-transparent z-20" />

          {/* Row 1: Flowing Left (Right to Left) */}
          <div className="testimonials-marquee-left flex items-stretch gap-5 sm:gap-6">
            {[...testimonialsDataRow1, ...testimonialsDataRow1].map((review, idx) => (
              <div
                key={`row1-${idx}`}
                className="w-[340px] sm:w-[410px] shrink-0 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(38,34,98,0.05)] hover:shadow-[0_12px_32px_rgba(38,34,98,0.12)] hover:border-brand/40 transition-all duration-300 flex flex-col justify-between text-left group relative overflow-hidden"
              >
                {/* Background Watermark Quote */}
                <Quote
                  size={52}
                  className="absolute bottom-3 right-3 text-brand/[0.04] pointer-events-none group-hover:text-brand/[0.08] transition-colors"
                />

                <div>
                  {/* Top: Student Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-13 h-13 rounded-full object-cover ring-2 ring-brand/20 shadow-sm shrink-0"
                        onError={(e) => {
                          e.currentTarget.src = '/team-1.jpg';
                        }}
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-gray-900 text-base leading-tight">
                            {review.name}
                          </h4>
                          <span title="Verified Alumni">
                            <CheckCircle2 size={15} className="text-brand fill-indigo-100 shrink-0" />
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-brand/80 line-clamp-1 mt-0.5">
                          {review.role}
                        </p>
                      </div>
                    </div>

                    {/* Workplace or Outcome Pill */}
                    {review.workplace && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-indigo-50 text-brand text-[11px] font-bold border border-indigo-200/60 shrink-0">
                        {review.workplace}
                      </span>
                    )}
                  </div>

                  {/* Stars & Highlight Pill */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={15} className="fill-current" />
                      ))}
                    </div>
                    {review.highlight && (
                      <span className="text-[11px] font-bold text-brand bg-brand/5 px-2.5 py-0.5 rounded-full border border-brand/10">
                        {review.highlight}
                      </span>
                    )}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 italic relative z-10 line-clamp-4">
                    “{review.quote}”
                  </p>
                </div>

                {/* Footer: Location & Verified Badge */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 relative z-10">
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin size={12} className="text-brand/60" />
                    <span className="text-[11px]">{review.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand/80 font-bold text-[11px]">
                    <BadgeCheck size={13} className="text-brand" />
                    <span>Verified Graduate</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Flowing Right (Left to Right) */}
          <div className="testimonials-marquee-right flex items-stretch gap-5 sm:gap-6">
            {[...testimonialsDataRow2, ...testimonialsDataRow2].map((review, idx) => (
              <div
                key={`row2-${idx}`}
                className="w-[340px] sm:w-[410px] shrink-0 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(38,34,98,0.05)] hover:shadow-[0_12px_32px_rgba(38,34,98,0.12)] hover:border-brand/40 transition-all duration-300 flex flex-col justify-between text-left group relative overflow-hidden"
              >
                {/* Background Watermark Quote */}
                <Quote
                  size={52}
                  className="absolute bottom-3 right-3 text-brand/[0.04] pointer-events-none group-hover:text-brand/[0.08] transition-colors"
                />

                <div>
                  {/* Top: Student Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-13 h-13 rounded-full object-cover ring-2 ring-brand/20 shadow-sm shrink-0"
                        onError={(e) => {
                          e.currentTarget.src = '/team-2.jpg';
                        }}
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-gray-900 text-base leading-tight">
                            {review.name}
                          </h4>
                          <span title="Verified Alumni">
                            <CheckCircle2 size={15} className="text-brand fill-indigo-100 shrink-0" />
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-brand/80 line-clamp-1 mt-0.5">
                          {review.role}
                        </p>
                      </div>
                    </div>

                    {/* Workplace or Outcome Pill */}
                    {review.workplace && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-indigo-50 text-brand text-[11px] font-bold border border-indigo-200/60 shrink-0">
                        {review.workplace}
                      </span>
                    )}
                  </div>

                  {/* Stars & Highlight Pill */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={15} className="fill-current" />
                      ))}
                    </div>
                    {review.highlight && (
                      <span className="text-[11px] font-bold text-brand bg-brand/5 px-2.5 py-0.5 rounded-full border border-brand/10">
                        {review.highlight}
                      </span>
                    )}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 italic relative z-10 line-clamp-4">
                    “{review.quote}”
                  </p>
                </div>

                {/* Footer: Location & Verified Badge */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 relative z-10">
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin size={12} className="text-brand/60" />
                    <span className="text-[11px]">{review.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand/80 font-bold text-[11px]">
                    <BadgeCheck size={13} className="text-brand" />
                    <span>Verified Graduate</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 p-2 pl-5 pr-3 rounded-full bg-white border border-brand/15 shadow-[0_4px_20px_rgba(38,34,98,0.06)]">
            <span className="text-xs sm:text-sm font-semibold text-gray-700">
              Ready to write your own career success story?
            </span>
            <a
              href="#courses"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand text-white text-xs font-bold hover:bg-brand-light transition shadow-md shadow-brand/20"
            >
              <span>Explore All Courses</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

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
            {teamList.map((member, index) => (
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 text-center">
              <div className="p-2 sm:p-3">
                <div className="text-brand font-black text-xl sm:text-2xl">70% Practical</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Live Hands-On Lab Drills</div>
              </div>
              <div className="p-2 sm:p-3">
                <div className="text-brand font-black text-xl sm:text-2xl">Direct 1:1</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Daily Doubt Clarification</div>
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

{/* Your Career Growth Starts Here! & Join To Grow */}
      <section id="enroll" className="py-16 md:py-24 px-4 sm:px-6 relative z-10 overflow-hidden">
        {/* Subtle Ambient Background Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-10 w-80 h-80 bg-brand/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        {/* Section Header */}
        <div className="max-w-6xl mx-auto mb-10 md:mb-14 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs md:text-sm font-black tracking-wider uppercase mb-3 shadow-sm">
            <Sparkles size={14} className="text-brand-light animate-pulse" />
            <span>Fast-Track Admissions · 2026 Cohort</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand tracking-tight mb-4">
            Your Career Growth Starts Here!
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Master in-demand skills, build recruiter-ready commercial portfolios, and unlock interviews across our 120+ corporate hiring network.
          </p>
        </div>

        {/* Bento Studio Enrollment Frame */}
        <div className="max-w-6xl mx-auto bg-gradient-to-b from-[#1b1747] to-[#0f0d2c] rounded-[32px] md:rounded-[42px] p-2.5 sm:p-3.5 md:p-4 shadow-[0_25px_65px_-12px_rgba(38,34,98,0.32)] border border-slate-700/60 relative z-10">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 items-stretch">
            
            {/* Left Panel: Visual & Social Proof Showcase */}
            <div className="w-full lg:w-[46%] relative bg-gradient-to-br from-[#262262] via-[#1a1744] to-[#120f38] rounded-[26px] md:rounded-[34px] flex items-end justify-center min-h-[360px] sm:min-h-[440px] lg:min-h-[580px] overflow-hidden group border border-white/5">
              {/* Rotating Ambient Concentric Radar Circles */}
              <div className="absolute top-1/2 left-1/2 w-60 h-60 sm:w-72 sm:h-72 border border-indigo-400/20 rounded-full animate-spin-slow pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] border border-dashed border-indigo-300/15 rounded-full animate-reverse-spin pointer-events-none" />
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />

              {/* Floating Glassmorphic Badge: Top-Left */}
              <div className="absolute top-5 left-5 z-20 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl p-2.5 sm:p-3 shadow-[0_12px_24px_rgba(0,0,0,0.18)] flex items-center gap-2.5 animate-float-subtle">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-black">
                  <BadgeCheck size={18} className="text-brand" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-black text-gray-900 leading-tight">100% Placement</p>
                  <p className="text-[9.5px] sm:text-[10px] font-semibold text-gray-500">Dedicated Support</p>
                </div>
              </div>

              {/* Floating Badge: Top-Right (Live Counseling Active) */}
              <div className="absolute top-5 right-5 z-20 bg-slate-900/85 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-lg flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <span className="text-[10.5px] font-bold text-white tracking-wide">Live Counseling Active</span>
              </div>

              {/* Student Portrait Cutout */}
              <img 
                src="/boy.png" 
                alt="Upsera Career Student" 
                className="absolute bottom-0 h-[86%] sm:h-[90%] lg:h-[92%] max-h-[500px] object-contain object-bottom z-10 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Floating Badge: Bottom-Left (Hiring Network) */}
              <div className="absolute bottom-6 left-5 z-20 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl p-2.5 sm:p-3 shadow-[0_12px_24px_rgba(0,0,0,0.18)] hidden sm:flex items-center gap-2.5 animate-float-delayed">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-black">
                  <Building2 size={18} className="text-brand" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-black text-gray-900 leading-tight">120+ Hiring Partners</p>
                  <p className="text-[9.5px] sm:text-[10px] font-semibold text-gray-500">Corporate Alliances</p>
                </div>
              </div>

              {/* Floating Badge: Bottom-Right (Rating) */}
              <div className="absolute bottom-6 right-5 z-20 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl p-2.5 px-3.5 shadow-[0_12px_24px_rgba(0,0,0,0.18)] hidden sm:flex items-center gap-2 animate-float-subtle">
                <div className="flex text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
                <span className="text-[11px] font-black text-gray-900">4.9 / 5.0</span>
              </div>

              {/* Bottom Subtle Gradient Fade */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
            </div>

            {/* Right Panel: High-End Interactive Form */}
            <div className="w-full lg:w-[54%] bg-white rounded-[26px] md:rounded-[34px] p-6 sm:p-8 md:p-12 flex flex-col justify-center relative z-20 shadow-xl border border-slate-100">
              {/* Form Title & Status */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/5 border border-brand/10 text-brand text-[11px] font-black tracking-wider uppercase mb-2">
                  <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                  <span>Reserve Your 1:1 Counseling Slot</span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-2">
                  Join to Grow !
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                  Fill in your details below and our counseling mentor will reach out within 24 hours with a personalized roadmap.
                </p>
              </div>

              {/* Interactive Form */}
              <form onSubmit={handleJoinSubmit} className="flex flex-col gap-3.5 sm:gap-4">
                {/* Full Name */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors pointer-events-none">
                    <Users size={17} />
                  </div>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    placeholder="Full Name" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 transition-all duration-300" 
                  />
                </div>

                {/* Email Address */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors pointer-events-none">
                    <Mail size={17} />
                  </div>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="Email Address" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 transition-all duration-300" 
                  />
                </div>

                {/* Phone Number */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors pointer-events-none">
                    <Phone size={17} />
                  </div>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    placeholder="Phone Number (e.g. +91 9876543210)" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 transition-all duration-300" 
                  />
                </div>

                {/* Interested Track Dropdown */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors pointer-events-none">
                    <Target size={17} />
                  </div>
                  <select 
                    name="course" 
                    value={selectedCourseForForm} 
                    onChange={(e) => setSelectedCourseForForm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-10 text-sm font-bold text-gray-800 focus:outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 transition-all duration-300 appearance-none cursor-pointer"
                  >
                    {coursesData.map(c => (
                      <option key={c.id} value={c.title}>Interested Track: {c.title}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-brand transition-colors">
                    <ChevronDown size={18} />
                  </div>
                </div>

                {/* Qualification / Current Role */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors pointer-events-none">
                    <Briefcase size={17} />
                  </div>
                  <input 
                    type="text" 
                    name="qualification" 
                    required 
                    placeholder="Qualification / Current Role (e.g. Final Year / Graduate)" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 transition-all duration-300" 
                  />
                </div>

                {/* Submit Action Button */}
                <button 
                  type="submit" 
                  disabled={formStatus !== 'idle'}
                  className={`relative overflow-hidden group/btn w-full mt-2 font-black py-4 px-8 rounded-xl shadow-[0_12px_28px_rgba(38,34,98,0.22)] hover:shadow-[0_18px_36px_rgba(38,34,98,0.32)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-base cursor-pointer
                    ${formStatus === 'success' 
                      ? 'bg-indigo-600 text-white shadow-indigo-600/30' 
                      : 'bg-gradient-to-r from-brand via-brand-light to-indigo-600 hover:from-brand-light hover:to-brand text-white'}`}
                >
                  {/* Shimmer sweep animation */}
                  <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                  {formStatus === 'idle' && (
                    <>
                      <span>Schedule 1:1 Counseling Today</span>
                      <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                  {formStatus === 'submitting' && (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Application...</span>
                    </span>
                  )}
                  {formStatus === 'success' && (
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 size={18} />
                      <span>Submitted! Mentor Will Call Within 24h</span>
                    </span>
                  )}
                </button>
              </form>

              {/* Trust Indicators */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between sm:justify-center gap-3 sm:gap-6 text-[11px] text-gray-500 font-semibold flex-wrap">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-brand" />
                  <span>100% Confidential</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-brand" />
                  <span>&lt; 24h Response</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles size={14} className="text-brand" />
                  <span>Free Syllabus Kit</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
