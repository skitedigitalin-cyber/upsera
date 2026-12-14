import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Mail, Phone, MapPin, Send } from 'lucide-react';
import Footer from '../components/Footer';

const Contact = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.target);
    // Replace with your Web3Forms Access Key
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
    <div className="bg-white min-h-screen font-sans text-gray-800 overflow-hidden relative">
      {/* Ambient Brand Glows (Same as Home Page) */}
      <div className="brand-glow glow-1"></div>
      <div className="brand-glow glow-2"></div>
      <div className="brand-glow glow-3"></div>
      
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
            <Link to="/" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>About us</Link>
            <Link to="/course" className="hover:text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Courses</Link>
            <Link to="/contact" className="text-brand transition" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="h-px bg-gray-100 my-2"></div>
            <button className="bg-brand text-white py-3 px-6 rounded-xl hover:bg-brand-light transition shadow-md">
              Enroll Now
            </button>
          </nav>
        </div>
      </div>

      {/* Custom Header using Home.css styling */}
      <header className="custom-header relative z-10">
        <div className="logo-container">
          <Link to="/">
            <img src="/logo.png" alt="Upsera Logo" className="custom-logo" />
          </Link>
        </div>
        <nav className="nav-pill hidden md:flex">
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/course">Courses</Link>
          <Link to="/contact" className="text-brand">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button className="btn-enroll hidden md:block">
            Enroll Now
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-brand p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-gray-200 transition">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Contact Hero Section */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 z-10 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-[0_8px_16px_rgba(0,0,0,0.06)] rounded-full text-xs md:text-sm mb-6 font-bold text-brand border border-gray-50 uppercase tracking-wide">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
            Get In Touch
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight">
            Let's Start a <br/><span className="text-brand relative inline-block mt-2">
              Conversation
              <svg className="absolute -bottom-1 left-0 w-full opacity-30" viewBox="0 0 300 20" fill="none"><path d="M5 15Q150 -5 295 15" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
            </span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-xl mx-auto font-medium">
            Have questions about our courses or want to explore partnership opportunities? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="relative pb-24 md:pb-32 px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto">

          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-stretch">
            
            {/* Left Column: Contact Info Cards */}
            <div className="w-full lg:w-5/12 flex flex-col gap-6">
              <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white hover:shadow-[0_25px_60px_rgba(38,34,98,0.12)] transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="w-14 h-14 rounded-[20px] bg-brand/5 text-brand flex items-center justify-center mb-6">
                  <Mail size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-500 mb-4">Drop us a line and we'll get back to you as soon as possible.</p>
                <a href="mailto:upseraacademy@gmail.com" className="text-brand font-bold text-lg hover:underline">upseraacademy@gmail.com</a>
              </div>

              <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white hover:shadow-[0_25px_60px_rgba(38,34,98,0.12)] transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="w-14 h-14 rounded-[20px] bg-brand/5 text-brand flex items-center justify-center mb-6">
                  <Phone size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-500 mb-4">Available Monday to Friday, 9am - 6pm (IST).</p>
                <a href="tel:+919360514241" className="text-brand font-bold text-lg hover:underline">+91 93605 14241</a>
              </div>

              <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white hover:shadow-[0_25px_60px_rgba(38,34,98,0.12)] transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="w-14 h-14 rounded-[20px] bg-brand/5 text-brand flex items-center justify-center mb-6">
                  <MapPin size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-gray-500 mb-4">Come say hi at our headquarters.</p>
                <address className="text-brand font-bold text-lg not-italic">
                  237/9, Pollachi Main Rd, SIDCO Post,<br />Rettiyar Colony, Coimbatore, Tamil Nadu 641021
                </address>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="w-full lg:w-7/12">
              <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-white relative overflow-hidden h-full flex flex-col justify-center">
                {/* Decorative accent inside form card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-bl-full -z-10"></div>
                
                <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Send a Message</h3>
                <p className="text-gray-500 mb-10 font-medium">Fill out the form below and our team will be in touch shortly.</p>
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-semibold text-gray-700 text-sm ml-1">Full Name</label>
                      <input type="text" name="name" id="name" required placeholder="John Doe" className="px-5 py-4 rounded-[16px] bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800 placeholder-gray-400" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-semibold text-gray-700 text-sm ml-1">Email Address</label>
                      <input type="email" name="email" id="email" required placeholder="john@example.com" className="px-5 py-4 rounded-[16px] bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800 placeholder-gray-400" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="font-semibold text-gray-700 text-sm ml-1">Subject</label>
                    <input type="text" name="Message_Subject" id="subject" required placeholder="How can we help you?" className="px-5 py-4 rounded-[16px] bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800 placeholder-gray-400" />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-semibold text-gray-700 text-sm ml-1">Message</label>
                    <textarea name="message" id="message" rows="5" required placeholder="Write your message here..." className="px-5 py-4 rounded-[16px] bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all text-gray-800 placeholder-gray-400 resize-none"></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus !== 'idle'}
                    className={`mt-4 w-full py-4 px-8 rounded-[16px] font-bold shadow-[0_12px_24px_rgba(38,34,98,0.25)] transition-all duration-300 flex items-center justify-center gap-2
                      ${formStatus === 'success' ? 'bg-green-500 hover:bg-green-600 shadow-green-500/25 text-white' : 'bg-brand hover:bg-brand-light hover:shadow-[0_16px_32px_rgba(38,34,98,0.35)] hover:-translate-y-1 text-white'}`}
                  >
                    {formStatus === 'idle' && <><Send size={20} /> Send Message</>}
                    {formStatus === 'submitting' && <span className="animate-pulse">Sending...</span>}
                    {formStatus === 'success' && <span>Message Sent Successfully!</span>}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
