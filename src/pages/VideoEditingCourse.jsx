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
  Video,
  Film,
  Camera,
  Scissors,
  Wand2,
  Sliders,
  Volume2,
  Play,
  Clapperboard,
  SlidersHorizontal,
  Maximize2,
  Eye,
  Music
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Course.css';
import courseHeroBg from '../assets/course-hero-bg.png';
import underlineImg from '../assets/underline.png';
import videoHeroImg from '../assets/video-hero.jpg';
import sealImg from '../assets/seal.png';
import signImg from '../assets/Sign.jpg';

function VideoEditingCourse() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openModuleAccordion, setOpenModuleAccordion] = useState(0);
  const [openFaqAccordion, setOpenFaqAccordion] = useState(0);
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [formStatus, setFormStatus] = useState('idle');
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [activeMediaFormat, setActiveMediaFormat] = useState('reels');
  const [activeColorGradeMode, setActiveColorGradeMode] = useState('graded');
  const [activeCreativeFilter, setActiveCreativeFilter] = useState('all');

  useEffect(() => {
    document.title = "Video Editing Course in Coimbatore";
  }, []);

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
    formData.append("course", "Video Editing Course in Coimbatore");
    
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

  // 9 Course Modules from Syllabus (PDF Page 7-11)
  const courseModules = [
    {
      num: "01",
      title: "Introduction to Video Editing",
      duration: "Week 1",
      badge: "Cinematic Basics",
      topics: [
        "Introduction to Video Editing Principles & Storytelling Philosophy",
        "Understanding Video Editing Fundamentals & Visual Language",
        "Video Formats, Codecs, Aspect Ratios & Resolutions (1080p, 4K, 8K)",
        "Frame Rates (24fps, 30fps, 60fps, 120fps) & Motion Blur Dynamics",
        "Understanding Camera Angles, Shot Compositions & Continuity Rules",
        "Video Editing Workflow from Raw Footage Ingestion to Final Master",
        "Introduction to Editing Software Workspaces & Hardware Setup",
        "Organising Video Files, B-Roll Bins and Production Media Assets"
      ]
    },
    {
      num: "02",
      title: "Video Editing Fundamentals – Adobe Premiere Pro",
      duration: "Week 2 - 3",
      badge: "Premiere Pro CC",
      topics: [
        "Introduction to Adobe Premiere Pro Interface & Keyboard Shortcuts",
        "Understanding the Editing Workspace, Source Monitor & Program Monitor",
        "Importing, Ingesting & Proxy Media File Workflows for 4K Footage",
        "Timeline Editing, Track Management & Ripple/Rolling Edits",
        "Cutting, Trimming, Splitting, J-Cuts, L-Cuts & Slip/Slide Tools",
        "Adding Seamless Transitions, Motion Cuts & Audio Crossfades",
        "Working with Adjustment Layers, Nested Sequences & Essential Sound",
        "Adding Kinetic Text, Lower Thirds, Titles, Subtitles & Captions",
        "Creating Viral Social Media Videos (Reels, TikTok, Shorts 9:16)",
        "Exporting Master Videos in Web, Broadcast & Cinema Formats"
      ]
    },
    {
      num: "03",
      title: "Advanced Video Editing Techniques",
      duration: "Week 4 - 5",
      badge: "Advanced Editing",
      topics: [
        "Advanced Timeline Editing Techniques & Match-Cutting Strategies",
        "Multi-Layer Video Compositing & Blending Modes",
        "Speed Ramping, Optical Flow & High-Impact Slow Motion Effects",
        "Green Screen Editing (Chroma Key with Ultra Key in Premiere)",
        "Masking, Rotoscoping & Planar Motion Tracking",
        "Video Stabilization, Warp Stabilizer & Rolling Shutter Repair",
        "Cinematic Transitions (Whip Pan, Zoom Blur, Glitch, Film Burn)",
        "Advanced Kinetic Typography & Synchronized Text Animations",
        "Multi-Camera Editing Workflows with Audio Auto-Synchronization",
        "Creating Professional Brand Commercials & Client Case Studies"
      ]
    },
    {
      num: "04",
      title: "Motion Graphics & Animation – Adobe After Effects",
      duration: "Week 6 - 7",
      badge: "VFX & Motion",
      topics: [
        "Introduction to Adobe After Effects & Dynamic Link with Premiere",
        "Understanding Composition Settings, 2D/3D Layers & Null Objects",
        "Keyframes, Graph Editor, Easy Ease & Speed Curve Interpolation",
        "Text and Logo Animation for High-Ticket Brand Openers",
        "Motion Graphics Design: Shape Layers, Track Mattes & Repeaters",
        "Visual Effects and Compositing Multi-Layer CGI Elements",
        "Green Screen Background Removal & Advanced Keylight Extraction",
        "3D Camera Tracker, Null Binding & Parallax Title Animations",
        "Creating High-Impact YouTube Channel Intros, Outros & Stingers"
      ]
    },
    {
      num: "05",
      title: "Colour Correction & Colour Grading",
      duration: "Week 8",
      badge: "DaVinci & Lumetri",
      topics: [
        "Introduction to Colour Theory, Gamut & Psychological Mood Palettes",
        "Understanding Colour Correction: White Balance, Exposure & Contrast",
        "Brightness, Contrast, Saturation & Dynamic Range Optimization",
        "Lumetri Color Scopes: Waveform, Vectorscope & Histogram",
        "Cinematic Colour Grading & Working with Industry 3D LUTs",
        "Skin Tone Correction, Hue Saturation Curves & Color Wheels",
        "Matching Colours Across Multi-Camera Video Clips in Sequences",
        "Creating Professional Stylized Looks (Teal & Orange, Moody, Noir)"
      ]
    },
    {
      num: "06",
      title: "Audio Editing & Sound Design",
      duration: "Week 9",
      badge: "Sound Design",
      topics: [
        "Introduction to Audio Editing & The Power of Cinematic Sound Design",
        "Understanding Audio Formats, Sample Rates & Bit Depths (48kHz/24bit)",
        "Background Music Selection, Stems Integration & Beat Synchronization",
        "Voice-Over Recording, Cleaning & Adobe Podcast AI Enhancement",
        "Sound Effects (SFX), Whooshes, Risers, Hits & Foley Layering",
        "Noise Reduction, Hiss Removal, De-Essing & EQ Balancing",
        "Audio Synchronization, Audio Ducking & Keyframing Volume Slopes",
        "Dialogue Management, Loudness Standards (-14 LUFS) & Mastering"
      ]
    },
    {
      num: "07",
      title: "AI-Powered Video Editing & Content Creation",
      duration: "Week 10",
      badge: "AI Video Suite",
      topics: [
        "Introduction to Next-Gen AI Video Editing Tools & Workflows",
        "AI-Assisted Video Editing: Runway Gen-2/Gen-3 Alpha & Adobe Firefly",
        "Text-to-Video and Image-to-Video Generation for B-Roll Creation",
        "AI Background Removal, Inpainting & Object Erasing without Green Screens",
        "Automatic Subtitle Generation, Word Animation & Auto-Translation",
        "AI Voiceovers & Text-to-Speech (ElevenLabs)",
        "AI Audio Cleaning, Noise Isolation & Voice Studio Enhancement",
        "AI-Based Video Effects, Upscaling & Frame Interpolation",
        "AI Prompt Workflows for Video Editing & Visual Generation"
      ]
    },
    {
      num: "08",
      title: "Social Media & Digital Content Editing",
      duration: "Week 11",
      badge: "Viral Content",
      topics: [
        "Introduction to High-Retention Social Media Video Editing",
        "Instagram Reels, TikTok & YouTube Shorts First 3-Second Hook Mechanics",
        "High-Retention YouTube Long-Form Video Pacing & Retention Curves",
        "Creating High-Conversion Promotional & Paid Advertisement Videos",
        "Corporate Brand Videos, Founder Storytelling & Interview Documentaries",
        "E-Commerce Product Videos, 3D Mockups & Unboxing Commercials",
        "Educational, Explainer & Course Video Production Workflows",
        "Podcast Video Editing with Multi-Camera Auto Switching",
        "Social Media Video Formats, Safe Zones & Cross-Platform Dimensions"
      ]
    },
    {
      num: "09",
      title: "Video Exporting, Publishing & Live Projects",
      duration: "Week 12",
      badge: "Studio Projects",
      topics: [
        "Video Rendering, Export Settings & Adobe Media Encoder Batch Queues",
        "Understanding Video Codecs (H.264, H.265/HEVC, ProRes 422 HQ)",
        "HD, Full HD, 4K & Vertical Video Master Exporting",
        "Optimizing Bitrates for YouTube, Instagram, Vimeo & Client Deliveries",
        "Video Quality and File Size Management for Archive & Cloud Sharing",
        "Project Organization, Backup Systems & Relinking Offline Footage",
        "Client Project 1: Complete Commercial YouTube Brand Video",
        "Client Project 2: High-Paced Viral Instagram Reel Pack (5 Reels)",
        "Client Project 3: Full Cinematic Promotional Advertisement Video",
        "Building a Killer Video Editing Showreel Portfolio on Behance & Vimeo"
      ]
    }
  ];

  // Types of Video Editing (6 Types from PDF Page 3-4)
  const typesOfVideoEditing = [
    {
      id: "basic",
      title: "1. Basic Video Editing",
      icon: Scissors,
      desc: "Includes all fundamental processes such as trimming, cutting, merging, footage arrangement, adding transitions, and audio-video synchronization using Adobe Premiere Pro and DaVinci Resolve."
    },
    {
      id: "advanced",
      title: "2. Advanced Video Editing",
      icon: Film,
      desc: "Making broadcast-grade videos through multi-camera editing, timeline management, advanced custom transitions, speed-ramping, match cuts, and multi-track audio choreography."
    },
    {
      id: "motion",
      title: "3. Motion Graphics & Animation",
      icon: Sparkles,
      desc: "Creating professional 2D/3D kinetic typography, animated brand logos, infographic overlays, and dynamic visual graphics utilizing Adobe After Effects and Premiere Pro."
    },
    {
      id: "vfx",
      title: "4. Visual Effects (VFX) & Compositing",
      icon: Wand2,
      desc: "Combining multiple visual elements to create cinematic scenes. Includes green screen chroma keying, background removal, rotoscoping, camera tracking, and special digital effects."
    },
    {
      id: "color",
      title: "5. Color Grading & Audio Editing",
      icon: Sliders,
      desc: "Enhancing the aesthetic value of video through contrast, exposure, white balance, and cinematic LUT color grading, paired with background score layering, voiceover EQ, and sound design."
    },
    {
      id: "project-dev",
      title: "6. Professional Project Development",
      icon: Video,
      desc: "Students synthesize cutting techniques, motion graphics, audio mastering, and AI tools to deliver complete promotional commercials, YouTube channel master videos, viral reels, and cinematic films."
    }
  ];

  // Categorized Creative Industry Roles (10 Roles from PDF Page 5)
  const careerRoles = [
    { title: "Commercial Video Editor", track: "cinema", salary: "₹4.5L - ₹10.0L", stack: ["Premiere Pro", "After Effects", "DaVinci"], deliverables: "TV Commercials & Digital Ads", desc: "Leads post-production, timeline structuring, and video story assembly for agencies and brands." },
    { title: "Cinematic Film Editor", track: "cinema", salary: "₹5.5L - ₹14.0L", stack: ["DaVinci Resolve", "Avid", "Premiere Pro"], deliverables: "Feature Films & OTT Web Series", desc: "Edits feature films, web series, and short movies with deep narrative pacing and dramatic cutting." },
    { title: "Viral Social Reels Specialist", track: "social", salary: "₹3.8L - ₹8.0L", stack: ["CapCut Pro", "Premiere Pro", "AI Tools"], deliverables: "9:16 High-Retention Reels & Shorts", desc: "Produces high-converting 9:16 Instagram Reels, TikToks, and YouTube Shorts." },
    { title: "YouTube Lead Video Editor", track: "social", salary: "₹4.2L - ₹9.5L", stack: ["Premiere Pro", "Photoshop", "Sound Design"], deliverables: "Long-Form High Retention Videos", desc: "Crafts high-retention long-form videos with engaging pacing, B-rolls, sound effects, and zooms." },
    { title: "Motion Graphics Designer", track: "vfx", salary: "₹4.8L - ₹11.0L", stack: ["After Effects", "Illustrator", "Blender 3D"], deliverables: "Kinetic Typography & 3D Idents", desc: "Creates kinetic typography, animated logos, title sequences, and 2D/3D animations." },
    { title: "Digital VFX Artist", track: "vfx", salary: "₹5.0L - ₹12.0L", stack: ["After Effects", "Mocha Pro", "Blender"], deliverables: "Chroma Keying & 3D Tracking", desc: "Composites green screen footage, tracks 3D camera movements, and applies digital visual effects." },
    { title: "DaVinci Colorist", track: "color", salary: "₹4.5L - ₹11.5L", stack: ["DaVinci Studio", "Color Panels", "LUTs"], deliverables: "Commercial & Cinema Film Grades", desc: "Color corrects and grades footage using DaVinci Resolve to achieve signature cinematic tones." },
    { title: "Digital Content Producer", track: "social", salary: "₹4.0L - ₹9.0L", stack: ["Multi-cam", "Premiere", "Photoshop"], deliverables: "Corporate Brand Media & Podcasts", desc: "Shoots and edits digital content for corporate channels, personal brands, and media outlets." },
    { title: "Video Production Assistant", track: "cinema", salary: "₹3.5L - ₹6.5L", stack: ["Camera Rigs", "Media Ingestion", "Rough Cuts"], deliverables: "Studio Set Footage Ingestion", desc: "Assists on studio sets, manages camera rigs, footage backups, and rough assembly cuts." },
    { title: "Freelance Creative Editor", track: "social", salary: "₹40k - ₹2.5L /mo", stack: ["Remote Suites", "Fiverr", "Upwork"], deliverables: "Global Direct-to-Client Media", desc: "Edits commercials, reels, and YouTube videos for global clients across Upwork and Fiverr." }
  ];

  // 3 Commercial Showreel Projects Built by Students
  const videoShowreels = [
    {
      title: "Aura Luxe — Cinematic Fashion Brand Commercial",
      format: "16:9 4K Cinema",
      duration: "0:45s",
      badge: "Commercial Ad",
      desc: "Multi-cam color graded in DaVinci Resolve with custom Teal & Orange film emulation, speed-ramped transitions, and synchronized bass hits in Premiere Pro.",
      software: ["DaVinci Resolve", "Premiere Pro", "Audition"],
      metrics: "Commercial TV & YouTube Ad Spec",
      client: "Luxury Apparel Brand"
    },
    {
      title: "HyperDrive — Viral 9:16 High-Retention Reel",
      format: "9:16 Vertical Reel",
      duration: "0:28s",
      badge: "Social Viral Reel",
      desc: "Engineered for maximum Instagram & Shorts retention: kinetic animated typography, sound effects, auto-zooms, mask transitions, and AI B-roll generation with Midjourney.",
      software: ["After Effects", "CapCut Pro AI", "Premiere Pro"],
      metrics: "Target 85%+ Watch Completion Rate",
      client: "Creator & Personal Brand"
    },
    {
      title: "The Silent Forest — Environmental Documentary Trailer",
      format: "2.39:1 Anamorphic",
      duration: "1:15s",
      badge: "Cinema Film Trailer",
      desc: "Atmospheric storytelling featuring drone footage stabilization, Foley audio soundscapes, green screen replacement, and cinematic title design in After Effects.",
      software: ["After Effects", "DaVinci Resolve", "Blender 3D"],
      metrics: "Film Festival Official Selection Spec",
      client: "Documentary Production House"
    }
  ];

  // Outcomes of the Course (6 items from PDF Page 5-6)
  const courseOutcomes = [
    { num: "01", text: "Knowing industry-standard video editing tools and software inside out." },
    { num: "02", text: "Advanced mastery in Adobe Premiere Pro, After Effects, DaVinci Resolve, and next-gen AI editing software." },
    { num: "03", text: "Deep understanding of core concepts in motion graphics, visual effects (VFX), color grading, and sound design." },
    { num: "04", text: "Creation of commercial-grade videos for social media, YouTube channels, advertisements, and cinema." },
    { num: "05", text: "Work placements and verified commercial client projects with real-life agency briefs." },
    { num: "06", text: "Building an agency-standard video editing showreel portfolio for immediate career success in the media industry." }
  ];

  // Tools & Technologies (PDF Page 11-12)
  const videoPlatforms = [
    { name: "Adobe Premiere Pro", role: "Timeline Editing & Commercial Cuts", badge: "PLATFORM", icon: "Pr" },
    { name: "Adobe After Effects", role: "Motion Graphics & Cinematic VFX", badge: "VFX SUITE", icon: "Ae" },
    { name: "DaVinci Resolve", role: "Color Grading & Fairlight Audio", badge: "COLOR SUITE", icon: "🎨" },
    { name: "Final Cut Pro", role: "High-Speed Magnetic Editing", badge: "PLATFORM", icon: "🎬" },
    { name: "Adobe Photoshop", role: "Thumbnail & Poster Key Art Design", badge: "GRAPHICS", icon: "Ps" },
    { name: "Adobe Audition", role: "Podcast & Cinematic Sound Design", badge: "AUDIO", icon: "Au" },
    { name: "Blender 3D", role: "3D Motion Elements & Camera Tracking", badge: "3D SUITE", icon: "🧊" },
  ];

  const pdfEditingPlatforms = [
    { name: "Adobe Premiere Pro", role: "Video Editing Software", badge: "SOFTWARE", icon: "Pr" },
    { name: "DaVinci Resolve", role: "Editing & Color Grading", badge: "SOFTWARE", icon: "Dv" },
    { name: "CapCut", role: "Short-Form Video Editor", badge: "SOFTWARE", icon: "Cc" },
    { name: "Final Cut Pro", role: "Professional Editing Suite", badge: "SOFTWARE", icon: "Fc" },
    { name: "Adobe After Effects", role: "Motion Graphics & VFX", badge: "MOTION & VFX", icon: "Ae" },
    { name: "Adobe Photoshop", role: "Graphics & Compositing Assets", badge: "GRAPHICS", icon: "Ps" },
    { name: "Canva", role: "Design & Thumbnail Assets", badge: "GRAPHICS", icon: "Cn" },
    { name: "Blender", role: "3D & VFX Integration", badge: "MOTION & VFX", icon: "Bl" },
    { name: "Adobe Audition", role: "Audio Editing Software", badge: "AUDIO", icon: "Au" },
    { name: "Audacity", role: "Voice & Sound Editing", badge: "AUDIO", icon: "Ad" },
    { name: "Adobe Podcast", role: "AI Audio Cleanup", badge: "AUDIO", icon: "Ap" },
    { name: "OBS Studio", role: "Screen & Video Recording", badge: "PRODUCTION", icon: "Ob" },
  ];

  const pdfAiAndSupportTools = [
    { name: "Runway", role: "AI Video Generation & Editing", badge: "AI TOOL", icon: "✨" },
    { name: "Adobe Firefly", role: "AI Visual Assets", badge: "AI TOOL", icon: "🔥" },
    { name: "Descript", role: "AI Audio & Video Editing", badge: "AI TOOL", icon: "📝" },
    { name: "VEED.io", role: "AI Subtitles & Video Suite", badge: "AI TOOL", icon: "🎬" },
    { name: "ElevenLabs", role: "AI Voiceover Generation", badge: "AI TOOL", icon: "🎙" },
    { name: "ChatGPT", role: "Scripting & Content Ideas", badge: "AI TOOL", icon: "💡" },
    { name: "HandBrake", role: "Video Transcoding & Export", badge: "PRODUCTION", icon: "⚙" },
    { name: "Media Encoder", role: "Render & Format Encoding", badge: "PRODUCTION", icon: "Me" },
    { name: "Google Drive", role: "Cloud Media Collaboration", badge: "PRODUCTION", icon: "Gd" },
    { name: "Pexels", role: "Stock Video Footage", badge: "ASSETS", icon: "Px" },
    { name: "Pixabay", role: "Royalty-Free Media Assets", badge: "ASSETS", icon: "Pb" },
    { name: "YouTube Studio", role: "Publishing & Channel Analytics", badge: "PLATFORM", icon: "Yt" },
  ];

  const videoAiTools = pdfAiAndSupportTools;

  // Student Reviews (5 items from PDF Page 12-14)
  const studentReviews = [
    {
      name: "Karthik",
      location: "Coimbatore",
      role: "Commercial Video Editor",
      review: "Before joining Upsera Academy, I had limited knowledge of professional video editing. I initially found timeline management, multi-layer editing, and audio synchronization challenging. The structured training in Adobe Premiere Pro helped me understand advanced editing techniques, transitions, and workflow management. Working on practical projects significantly improved my editing skills and confidence."
    },
    {
      name: "Pragadeeswaran",
      location: "Palani",
      role: "Motion Graphics Designer",
      review: "The training provided valuable exposure to professional color correction, cinematic grading, chroma keying, and visual effects. Initially, I struggled with color consistency and compositing techniques, but practical sessions using DaVinci Resolve and After Effects helped me improve my technical understanding and achieve better results in my projects."
    },
    {
      name: "Sai Priya",
      location: "Tirupur",
      role: "Content Creator & Editor",
      review: "The AI-powered video editing sessions gave me a better understanding of modern content creation workflows. I learned about AI-assisted editing, automatic subtitle generation, background removal, and audio enhancement. Combining these tools with traditional editing techniques helped me improve my workflow efficiency and creative approach."
    },
    {
      name: "Abhirami",
      location: "Madurai",
      role: "Social Media Video Specialist",
      review: "Upsera Academy offers a practical learning environment with excellent trainer support. I gained knowledge of Premiere Pro, After Effects, and professional video production techniques. The project-based training helped me improve my technical and creative abilities."
    },
    {
      name: "Sandeep",
      location: "Coimbatore",
      role: "VFX & Video Editor",
      review: "I had a great learning experience at Upsera Academy. The training in After Effects, motion graphics, and animation helped me understand professional video production workflows. The practical sessions were especially useful in developing my skills."
    }
  ];

  // Course Highlights (6 points from PDF Page 14-15)
  const courseHighlights = [
    {
      num: "01",
      title: "Learn Through Live Projects",
      desc: "Practice both through assignments as well as live projects that will help you master professional videos, brand promotions, social media reels, and commercial advertisements."
    },
    {
      num: "02",
      title: "Course in Professional Video Editing",
      desc: "Get trained in standard software like Adobe Premiere Pro, After Effects, DaVinci Resolve and learn about video editing, motion graphics, visual effects, color grading, and audio mastering."
    },
    {
      num: "03",
      title: "Video Editing Through Artificial Intelligence",
      desc: "Practice video editing with the help of AI for producing auto-subtitles, background removal, enhanced visuals, and using generative video assets created by AI."
    },
    {
      num: "04",
      title: "Learning from Experts",
      desc: "Practice video editing under the guidance of expert mentors through interactive studio classes, practical training, individual coaching, and frame-by-frame critique."
    },
    {
      num: "05",
      title: "Industry Exposure and Internship",
      desc: "Gain industry exposure by means of structured training, assignments, and a 2-month internship that will help you learn real commercial workflows of video post-production."
    },
    {
      num: "06",
      title: "Career Growth and Portfolio Making",
      desc: "Create assignments that make you a professional video editor, assemble a creative showreel portfolio, develop interview skills, and get placed in the media and entertainment industry."
    }
  ];

  // Placement Support 6 Steps (PDF Page 16)
  const placementSteps = [
    { step: "01", title: "Placement Assistance", desc: "Dedicated placement cell connecting you with hiring production houses, digital marketing agencies, YouTube creators, and media studios." },
    { step: "02", title: "Resume Building", desc: "Media-tailored resumes and curated showreel link hubs highlighting commercial client projects, tools mastered, and creative specialties." },
    { step: "03", title: "Interview Preparation", desc: "Preparation for creative director interviews, real editing speed tests, timeline breakdown questions, and project scenario walk-throughs." },
    { step: "04", title: "Career Guidance Sessions", desc: "One-on-one sessions with senior video directors to identify your niche (Commercial Ads, YouTube Pacing, Cinema, VFX, or Color Grading)." },
    { step: "05", title: "Mock Interview Sessions", desc: "Hands-on editing drills and studio mock interviews with seasoned creative leads providing constructive, actionable feedback." },
    { step: "06", title: "Job Readiness Training", desc: "Client feedback handling, rapid turnaround protocols, media storage workflows, and professional creative freelancing ethics." }
  ];

  // Who Can Join (PDF Page 16-17)
  const whoCanJoin = [
    { num: "01", title: "Students", desc: "Learn in-demand video editing and motion graphics skills alongside college to step into creative careers.", icon: GraduationCap },
    { num: "02", title: "Freshers", desc: "Gain practical studio training and build a verified showreel portfolio to land your first video editor job.", icon: Rocket },
    { num: "03", title: "Working Professionals", desc: "Upgrade to cinematic editing, DaVinci Resolve color grading, and AI tools to step up your salary tier.", icon: Briefcase },
    { num: "04", title: "Entrepreneurs & Creators", desc: "Create high-converting social media ads, founder brand reels, and YouTube videos for your own business.", icon: Building2 },
    { num: "05", title: "Aspiring Freelancers", desc: "Offer high-ticket video editing services to international creators and agencies across the globe.", icon: Laptop },
    { num: "06", title: "Career Changers", desc: "Transition into the booming media, entertainment, advertising, and digital content production industry.", icon: Compass }
  ];

  const faqCategories = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'internship', label: 'Screening & Labs' },
    { id: 'placements', label: 'Placement' },
    { id: 'fees', label: 'Fee' }
  ];

  // 15 FAQs (Complete from PDF Page 18-20 - Categorized)
  const faqs = [
    {
      id: 1,
      categories: ["all", "training"],
      q: "1. Which is the Best Video Editing Course in Coimbatore?",
      a: "The best video editing course needs to have an updated curriculum, practical studio training, modern software, and real project work. At Upsera Academy, the course is designed for career-oriented learning through practical training with Premiere Pro, After Effects, DaVinci Resolve, and next-gen AI video tools."
    },
    {
      id: 2,
      categories: ["all", "training", "internship"],
      q: "2. How long does the course last?",
      a: "The course offered at Upsera Academy consists of 1 month of intensive classroom & studio training followed by 2 months of hands-on internship (Total 3 Months), providing comprehensive post-production experience."
    },
    {
      id: 3,
      categories: ["all", "fees"],
      q: "3. What are the course fees?",
      a: "The course fee varies based on training schedules and studio lab slots. Upsera Academy offers flexible installment plans and scholarship assistance. Contact our admissions desk at +91 93605 14241 for detailed fee information."
    },
    {
      id: 4,
      categories: ["all", "eligibility", "training"],
      q: "4. Can I learn video editing without any experience?",
      a: "Yes! People with zero prior experience can start learning from scratch. We teach the fundamentals of storytelling, software interfaces, cutting tools, and timeline basics before moving to advanced VFX and color grading."
    },
    {
      id: 5,
      categories: ["all", "eligibility"],
      q: "5. Who is eligible for this course?",
      a: "Freshers, college students, graduates, working professionals, digital content creators, and aspiring freelancers are fully eligible to enroll."
    },
    {
      id: 6,
      categories: ["all", "training"],
      q: "6. Which software will I learn in the video editing classes in Coimbatore?",
      a: "You will master Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, CapCut, Adobe Audition, Photoshop, and AI video suites like Runway Gen-3, Adobe Firefly, and ElevenLabs."
    },
    {
      id: 7,
      categories: ["all", "placements"],
      q: "7. Is video editing a good career choice in Coimbatore?",
      a: "Yes. Video editing is a high-growth career choice in media organizations, digital marketing agencies, film production houses, corporate brands, advertising agencies, and YouTube creator teams across Coimbatore, Chennai, and Bangalore."
    },
    {
      id: 8,
      categories: ["all", "training"],
      q: "8. What would I learn in this video editing training?",
      a: "You will learn video editing basics, transitions, motion graphics, cinematic color grading, audio sound design, visual effects (VFX), AI video tools, social media reels editing, and commercial publishing."
    },
    {
      id: 9,
      categories: ["all", "internship", "placements"],
      q: "9. Will there be any internship opportunities after this training?",
      a: "Yes. Upsera Academy provides a guaranteed 2-month internship after the 1-month training period where you work on live commercial client projects and build your verified portfolio."
    },
    {
      id: 10,
      categories: ["all", "placements", "eligibility"],
      q: "10. Can freshers have jobs after this training?",
      a: "Yes. Freshers can qualify for job positions like Video Editor, Junior Video Editor, Social Media Video Editor, Motion Graphics Designer, and Video Production Assistant."
    },
    {
      id: 11,
      categories: ["all", "training"],
      q: "11. Will I be given a certificate once I finish the course?",
      a: "Yes. An advanced level professional certificate is awarded by Upsera Academy upon successful completion of the course and live project portfolio."
    },
    {
      id: 12,
      categories: ["all", "placements"],
      q: "12. Is it possible to start working as a freelancer after I complete the course?",
      a: "Yes. You can start freelancing in video editing for YouTube creators, Instagram influencers, commercial brand ads, corporate promotions, and international clients."
    },
    {
      id: 13,
      categories: ["all", "training"],
      q: "13. What is the best software to use for professional video editing?",
      a: "Adobe Premiere Pro is the industry standard for video editing and timeline assembly, Adobe After Effects is the standard for motion graphics and visual effects, and DaVinci Resolve is the global standard for color grading."
    },
    {
      id: 14,
      categories: ["all", "training", "placements"],
      q: "14. What are the advantages of taking a video editing course?",
      a: "Video editing courses provide creative storytelling skills, technical software knowledge, an agency-standard portfolio, and immediate career options in the media, film, advertising, and digital content industries."
    },
    {
      id: 15,
      categories: ["all", "eligibility"],
      q: "15. Is it possible to take the course even before getting the degree certificate?",
      a: "Yes. College students in their final year or awaiting results can join the program and begin their practical video editing training immediately."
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
              <span className="text-brand font-bold">Video Editing Course in Coimbatore</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/5 border border-brand/15 text-brand text-xs font-black tracking-wider uppercase mb-4 shadow-xs">
                  <Sparkles size={14} className="text-brand-light animate-pulse" />
                  <span>Video Editing Classes in Coimbatore</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-black text-brand leading-[1.15] tracking-tight mb-4">
                  Best Video Editing <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-indigo-600">Course in Coimbatore</span> with AI-Powered Skills
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3">
                  Make Your Creativity into a Successful Career!
                </p>

                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-medium max-w-2xl">
                  Join Video Editing Classes in Coimbatore at Upsera Academy &amp; learn video editing like a pro using Adobe Premiere Pro, After Effects, DaVinci Resolve &amp; AI video editing software. Practice your skills in areas such as video editing, motion graphics, visual effects, color grading, and storyboarding. Develop a professional portfolio through project-based learning and acquire the skills you need to start your career in video editing.
                </p>

                {/* Highlight Bar (Strictly from PDF) */}
                <div className="flex items-center gap-4 flex-wrap mb-7 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs w-full sm:w-auto">
                  <div className="flex items-center gap-2 pr-4 border-r border-slate-200 text-xs font-black text-brand">
                    <Sparkles size={16} className="text-brand-light" />
                    <span>30% Theory · 70% Practical · 1M Training + 2M Internship</span>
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

              {/* Right Column: Clean Studio Photo Card (PDF Skills Only) */}
              <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden bg-slate-950 border-2 border-indigo-200/80 shadow-2xl flex flex-col group">
                  <div className="bg-black/90 px-4 py-2.5 flex items-center justify-between border-b border-slate-800 text-xs font-mono">
                    <span className="text-slate-200 text-[11px] font-sans font-bold flex items-center gap-1.5">
                      <Film size={13} className="text-indigo-300" />
                      Video Editing &amp; AI Tools
                    </span>
                    <span className="text-[10px] text-indigo-300 font-sans font-semibold">
                      Coimbatore
                    </span>
                  </div>

                  {/* Photo Frame */}
                  <div className="relative overflow-hidden aspect-[16/11]">
                    <img 
                      src={videoHeroImg} 
                      alt="Upsera Academy Video Editing Training in Coimbatore" 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>

                  {/* PDF Tools Summary Footer */}
                  <div className="bg-black/95 p-4 border-t border-slate-800 text-left">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'AI Video Tools'].map((tool) => (
                        <span key={tool} className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-white/10 text-indigo-100 border border-white/10">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-indigo-300 shrink-0" />
                      <span>1 Month Training + 2 Months Internship</span>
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
          <div className="bg-gradient-to-br from-white via-indigo-50/30 to-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Pedagogy &amp; Studio Drills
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
                <div className="text-xs font-bold text-gray-800">Theory &amp; Storytelling</div>
                <div className="text-[11px] text-gray-500 mt-1">Pacing, cuts, color theory &amp; audio flow</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand mb-1">70%</div>
                <div className="text-xs font-bold text-gray-800">Studio Editing Lab</div>
                <div className="text-[11px] text-gray-500 mt-1">Footage slicing, VFX &amp; color grading</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-indigo-600 mb-1">1 Month</div>
                <div className="text-xs font-bold text-gray-800">Core Training</div>
                <div className="text-[11px] text-gray-500 mt-1">Premiere, After Effects &amp; AI suites</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-3xl font-black text-brand-light mb-1">2 Months</div>
                <div className="text-xs font-bold text-gray-800">Agency Internship</div>
                <div className="text-[11px] text-gray-500 mt-1">Live commercials, reels &amp; YouTube videos</div>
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

        {/* Section: What Is Video Editing? (PDF Page 3) */}
        <section className="mb-24">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Art &amp; Technique
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-4">
              What Is Video Editing?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-4">
              Video Editing is the practice of altering and combining video footage to make meaningful and visually interesting material. It entails the manipulation of videos, inclusion of transitions, sound, visual effects, animations, and color grading using specialized software like Adobe Premiere Pro, After Effects, and DaVinci Resolve.
            </p>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium mb-6">
              Video Editing is essential in the production of films, advertisement campaigns, and digital content production. Studying video editing will allow the students to learn valuable skills that could help in their future media industry jobs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Scissors size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Visual Montage</div>
                  <div className="text-[11px] text-gray-500">Pacing, J-Cuts &amp; Transitions</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Sliders size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Color &amp; Mood</div>
                  <div className="text-[11px] text-gray-500">DaVinci Resolve LUTs &amp; Grading</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-brand flex items-center justify-center font-bold">
                  <Volume2 size={20} />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Cinematic Sound</div>
                  <div className="text-[11px] text-gray-500">Foley, SFX &amp; Dialogue EQ</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Types of Video Editing (Strictly from PDF Page 3-4) */}
        <section className="mb-24 scroll-mt-20" id="types-of-video-editing">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="flex flex-col items-center mb-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand tracking-tight text-center">
                Types of Video Editing
              </h2>
              <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
              Master all core disciplines of video editing, motion graphics, visual effects, color grading, and project development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {typesOfVideoEditing.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-brand/30 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black text-brand bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-lg">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-gray-900 mb-2">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Career Opportunities & Popular Roles (Strictly from PDF Page 5) */}
        <section className="mb-24 scroll-mt-20" id="career-opportunities">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Career Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
                Popular Career Roles After Video Editing Course in Coimbatore
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                A Video Editing Course in Coimbatore helps students build skills in video production, motion graphics, film editing, visual effects &amp; AI-powered content creation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {[
                "Professional Video Editor",
                "Film Editor",
                "Video Content Creator",
                "YouTube Video Editor",
                "Social Media Video Editor",
                "Motion Graphics Designer",
                "VFX Artist",
                "Video Production Assistant",
                "Color Grading Artist",
                "Freelance Video Editor"
              ].map((roleTitle, idx) => (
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

        {/* Section: Outcomes of the Course (PDF Page 5-6) */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-indigo-950 via-brand to-[#15123d] text-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-white/10">
            <span className="text-[11px] font-black tracking-widest text-indigo-300 uppercase bg-white/10 px-3 py-1 rounded-full">
              What You Will Achieve
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mt-3 mb-8 text-white">
              Outcomes of the Video Editing Course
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

        {/* Section: Why Learn at Upsera Academy (PDF Page 6-7) */}
        <section className="mb-24 scroll-mt-20" id="why-choose-us">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Why Choose Upsera Academy
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Why Learn at Upsera Academy for Video Editing Course in Coimbatore?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy provides professional Video Editing Classes in Coimbatore. Here, one can learn video editing software such as Adobe Premiere Pro, After Effects, DaVinci Resolve, and AI-based video editing software.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Practical Training: 70%</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Hands-on practical training in video editing software, color grading, audio editing, and real-time projects.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Expert Trainers</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Learn directly from experienced video editing trainers with real industry project guidance.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Zap size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Latest Curriculum</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Updated curriculum covering Video Editing, Motion Graphics, VFX, Color Grading, and AI Tools.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Briefcase size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Internships</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                2-month internship exposure working on live assignments, reels, and commercial video editing tasks.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Compass size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Job Guidance</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Placement assistance, resume preparation, and interview support for media and editing roles.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Award size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Fees</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Reasonable fee structure designed for students, freshers, and aspiring creators.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition sm:col-span-2 lg:col-span-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand flex items-center justify-center font-bold mb-4">
                <Award size={24} />
              </div>
              <h3 className="text-base font-black text-gray-900 mb-1">Certifications</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Industry-recognized course completion and internship certificates from Upsera Academy.
              </p>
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
                The Video Editing Course in Coimbatore at Upsera Academy gives students complete practical knowledge of Adobe Premiere Pro, After Effects, DaVinci Resolve, and AI-powered video tools.
              </p>
              <p>
                Students learn through real projects including promotional advertisements, social media reels, corporate videos, and creative video edits to build a strong portfolio.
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

        {/* Section: Tools & Technologies (PDF Page 11-12) */}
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
                  Video Editing Tools &amp; Technologies You Will Master
                </h2>
                <img src={underlineImg} alt="underline" className="w-[180px] mt-1.5 object-contain" />
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                Hands-on video editing training on industry-leading creative platforms and next-gen AI tools. Work on real commercial footage, color grades, sound mixes, and VFX pipelines.
              </p>
            </div>

            {/* Interactive Showcase Container: Live Platform & AI Integration */}
            <div className="bg-slate-50/70 border border-slate-200/90 rounded-[28px] p-6 sm:p-8 shadow-2xs">
              <div className="text-center mb-6">
                <span className="text-[10px] sm:text-xs font-black tracking-widest text-gray-400 uppercase">
                  Hover to Pause &bull; Live Platform &amp; AI Integration
                </span>
              </div>

              {/* Row 1: Editing NLEs & Creative Suites (Marquee LTR) */}
              <div className="tools-marquee-wrapper mb-4">
                <div className="animate-tools-marquee-ltr gap-3.5 sm:gap-4 py-1">
                  {[...pdfEditingPlatforms, ...pdfEditingPlatforms].map((tool, idx) => (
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

              {/* Row 2: AI Video & Generative Suites (Marquee RTL) */}
              <div className="tools-marquee-wrapper">
                <div className="animate-tools-marquee-rtl gap-3.5 sm:gap-4 py-1">
                  {[...videoAiTools, ...videoAiTools].map((tool, idx) => (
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

        {/* Section: Students Review (PDF Page 12-14) */}
        <section className="mb-24 scroll-mt-20" id="student-reviews">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#262262] tracking-tight">
                Students Review
              </h2>
              <img src={underlineImg} alt="underline" className="w-[140px] mt-1.5 object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 font-medium">
              Read authentic feedback from learners across Coimbatore, Palani, Tirupur, and Madurai who mastered creative video editing at Upsera Academy.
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

        {/* Section: Course Highlights (PDF Page 14-15) */}
        <section className="mb-24 scroll-mt-20" id="course-highlights">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Core Differentiators
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Video Editing Course in Coimbatore – Highlights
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
                After successfully completing the Video Editing course in Coimbatore at Upsera Academy, we support the students in preparing themselves for the career opportunities available through placement assistance, interview preparation, and guidance.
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

        {/* Section: Who Can Join (PDF Page 16-17) */}
        <section className="mb-24 scroll-mt-20" id="who-can-join">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Creative Aspirants
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              Who Can Join This Video Editing Course?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              The Video Editing Course by Upsera Academy is perfect for all students, beginners, or video editors who are keen on learning video editing with a professional edge &amp; getting into the world of the media and entertainment industry.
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
                  The advanced level certificate at Upsera Academy acknowledges all that you learn in terms of practical knowledge and digital video editing skills throughout the course. By going through industry-based training &amp; project experience, you can enhance your professional profile and also prove your capability in dealing with practical video production situations.
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  By completing the course &amp; doing practical projects, you can earn the certificate. Show your learning and gain confidence as you prepare to get into the media and digital content industry.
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
                    <div className="text-sm font-black text-gray-900">Professional Video Editing &amp; Motion Graphics</div>
                    <div className="text-[9.5px] text-gray-500 mt-1">Covering Premiere Pro, After Effects, DaVinci Resolve &amp; AI Video Tools</div>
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

        {/* Section: How to Get Started (PDF Page 17-18) */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-black tracking-widest text-brand uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Getting Started Guide
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand mt-3 mb-3">
              How to Get Started at Upsera Academy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              Upsera Academy Getting Started Guide – 4 simple steps to begin your video editing career.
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
                Complete the admission details and registration process to get enrolled in your dream course and reserve your studio lab slot.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Frequently Asked Questions - Kraftshala Inspired Clean Architecture */}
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
              Frequently Asked Questions regarding Video Editing Course in Coimbatore at Upsera Academy.
            </p>
          </div>

          {/* Kraftshala 2-Column Architecture: Left Vertical Sidebar + Right Clean Accordion */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-start">
              
              {/* Left Column: Vertical Category Sidebar */}
              <div className="w-full md:w-56 lg:w-64 shrink-0">
                {/* Mobile View: Horizontal Scrollable Tab Bar */}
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

                {/* Desktop View: Kraftshala Vertical Navigation Menu */}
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
                  <span>Free Studio Consultation</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Book Your Seat for <br />
                  <span className="text-indigo-300">Professional Video Editing Batch</span>
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  Connect with our senior video editing mentors in Coimbatore to get your customized course roadmap, installment options, and studio lab timings.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Free 1-on-1 Studio Counseling &amp; Showreel Review</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 size={16} className="text-indigo-300 shrink-0" />
                    <span>Complete Software Suite (Premiere, After Effects, DaVinci) Guide</span>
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
                  Enquire for Video Editing Course
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-5">
                  Fill in your details below and our team will get in touch within 2 business hours.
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
                      placeholder="e.g. Arun Kumar"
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
                        placeholder="e.g. arun@example.com"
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
                      <option value="Studio Lab Offline (Coimbatore)">Studio Lab / Offline (Coimbatore Campus)</option>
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
                      placeholder="Ask about studio slots, Premiere/After Effects tools or fee details..."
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

export default VideoEditingCourse;
