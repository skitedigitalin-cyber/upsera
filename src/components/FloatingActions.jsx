import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, X, Sparkles, ArrowRight, CheckCircle2, PhoneCall, GraduationCap } from 'lucide-react';

const COURSE_OPTIONS = [
  { match: 'digital-marketing', label: 'Digital Marketing Course in Coimbatore' },
  { match: 'full-stack', label: 'Full Stack Course in Coimbatore' },
  { match: 'video-editing', label: 'Video Editing Course in Coimbatore' },
  { match: 'app-development', label: 'App Development Course in Coimbatore' },
  { match: 'personal-branding', label: 'Personal Branding Strategy Course in Coimbatore' },
  { match: 'ui-ux', label: 'UI UX Designer Course in Coimbatore' },
  { match: 'graphic-design', label: 'Graphic Design Course in Coimbatore' }
];

const getCourseFromPath = (pathname) => {
  const lower = pathname.toLowerCase();
  const matched = COURSE_OPTIONS.find((c) => lower.includes(c.match));
  return matched ? matched.label : 'Digital Marketing Course in Coimbatore';
};

const FloatingActions = () => {
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(() => getCourseFromPath(location.pathname));
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    setSelectedCourse(getCourseFromPath(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleQuickEnrollSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    const formData = new FormData(e.target);
    formData.append('access_key', '4adc6bd7-434f-4489-97c7-9c87eb094cc3');
    formData.append('course', selectedCourse);
    formData.append('source', `Floating Quick Enroll Popup (${location.pathname})`);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        setFormStatus('success');
        e.target.reset();
      } else {
        alert('Something went wrong. Please try again.');
        setFormStatus('idle');
      }
    } catch (error) {
      alert('Error sending application. Please try again.');
      setFormStatus('idle');
    }
  };

  return (
    <aside className="public-contact-actions" aria-label="Academy contact actions">
      {/* Left Side Innovative Quick Enroll Floating Popup (All Public Pages) */}
      <div className="fixed bottom-5 left-4 sm:bottom-7 sm:left-7 z-[998]">
        {isPopupOpen ? (
          <div
            role="dialog"
            aria-label="Quick Course Enroll Popup"
            className="w-[300px] sm:w-[336px] rounded-[26px] bg-white/95 backdrop-blur-xl border border-indigo-200/80 shadow-[0_24px_60px_-12px_rgba(38,34,98,0.38)] overflow-hidden transition-all duration-300"
          >
            {/* Brand Gradient Interactive Header */}
            <div className="relative bg-gradient-to-br from-[#262262] via-[#2b2672] to-[#36308a] px-4 py-3.5 text-white overflow-hidden">
              <div className="absolute -right-6 -top-8 w-24 h-24 rounded-full bg-indigo-400/20 blur-xl pointer-events-none" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 animate-pulse" />
                    <span>Upsera Quick Enroll</span>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-black leading-snug text-white">
                    Book Your Demo &amp; Syllabus
                  </h4>
                </div>

                {/* Close Icon */}
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(false)}
                  aria-label="Close Quick Enroll Popup"
                  title="Close popup"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all hover:rotate-90 cursor-pointer shrink-0 border border-white/15"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Body */}
            {formStatus === 'success' ? (
              <div className="p-5 text-center space-y-3 bg-white">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-brand mx-auto flex items-center justify-center">
                  <CheckCircle2 size={26} />
                </div>
                <div>
                  <h5 className="text-sm font-black text-brand">Enquiry Submitted!</h5>
                  <p className="text-xs text-gray-600 font-medium mt-1 leading-relaxed">
                    Thank you! Our Coimbatore academic counselor will call you shortly with syllabus &amp; batch details.
                  </p>
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-brand text-[11px] font-bold transition cursor-pointer"
                  >
                    New Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPopupOpen(false)}
                    className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-gray-700 text-[11px] font-bold transition cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickEnrollSubmit} className="p-4 space-y-2.5 bg-white">
                {/* Course Selector */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
                    Course
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 focus:outline-none focus:border-brand text-xs font-bold text-brand transition cursor-pointer"
                  >
                    {COURSE_OPTIONS.map((opt) => (
                      <option key={opt.match} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name + Phone Compact Stack */}
                <div className="grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Full Name *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Mobile Number *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 focus:outline-none focus:border-brand text-xs font-medium text-gray-800 transition"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#262262] to-[#36308a] hover:opacity-95 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand/25 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70"
                >
                  {formStatus === 'submitting' ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Sparkles size={13} className="text-indigo-200" />
                      <span>Submit &amp; Enroll</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between pt-0.5 text-[10px] text-gray-400 font-semibold">
                  <a href="tel:+919360514241" className="hover:text-brand flex items-center gap-1 transition">
                    <PhoneCall size={10} />
                    <span>+91 93605 14241</span>
                  </a>
                  <span>30% Theory · 70% Practical</span>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Minimized Launcher Pill after Closing */
          <button
            type="button"
            onClick={() => setIsPopupOpen(true)}
            className="group bg-gradient-to-r from-[#262262] to-[#36308a] hover:shadow-xl text-white pl-3.5 pr-4 py-3 rounded-full shadow-[0_12px_30px_rgba(38,34,98,0.35)] border border-indigo-300/30 flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            title="Open Quick Enroll"
          >
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
              <GraduationCap size={15} className="text-indigo-200" />
            </span>
            <span className="text-xs font-black tracking-wide">Quick Enroll</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform text-indigo-200" />
          </button>
        )}
      </div>

      {/* Right Side Existing Scroll To Top + WhatsApp FAB */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[999] flex flex-col gap-3 items-center">
        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          hidden={!showScrollTop}
          className={`bg-white hover:bg-gray-100 text-brand w-12 h-12 rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 border border-gray-100 cursor-pointer ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
          title="Scroll to Top"
        >
          <ArrowUp size={24} />
        </button>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/919360514241"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#1ebe57] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.3)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
          title="Chat on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>
    </aside>
  );
};

export default FloatingActions;
