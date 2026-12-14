import { useState } from 'react';

const contactQuestions = [
  [
    "Do I need prior experience to join?",
    "No. Our courses start from fundamentals and progress to advanced, industry-level skills — beginners, students, graduates and working professionals are all welcome."
  ],
  [
    "Are classes online or offline?",
    "Both. You can choose classroom training at our Coimbatore campus or live online batches, with weekday and weekend options."
  ],
  [
    "Will I get placement support?",
    "Yes. Every program includes resume building, mock interviews, interview preparation and direct placement drives with 120+ hiring partners."
  ],
  [
    "Do I receive a certificate?",
    "Yes — an Advanced-Level Certification plus an internship letter after completing your projects and the pre-placement assessment."
  ],
  [
    "How do I enroll?",
    "Fill in the form above or call +91 93605 14241. A counsellor will guide you through batches, fees and the next start date."
  ]
];

export function ContactExtras() {
  return (
    <>
      <section className="pdf-section">
        <div className="pdf-directions">
          <div><strong>Upsera Academy</strong><p>Coimbatore, Tamil Nadu</p></div>
          <a className="pdf-button" href="https://www.google.com/maps/search/?api=1&query=Upsera+Academy+Coimbatore">Get Directions</a>
        </div>
      </section>
      <section className="pdf-section pdf-contact-faq">
        <h2>Frequently Asked Questions</h2>
        {contactQuestions.map(([question, answer], index) => (
          <details key={question} name="contact-questions" open={index === 0 || undefined}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}

export function AboutLearning() {
  return (
    <section className="pdf-section pdf-about-learning">
      <div>
        <h2>Quality Education Should Be Accessible</h2>
        <p>We offer career-focused courses at affordable fees without compromising on learning standards. With experienced trainers, individual guidance, career development sessions and placement support, we help learners build professional skills, confidence and readiness for industry opportunities.</p>
        <ul className="pdf-checks">
          <li>30% Theory · 70% Practical training model</li>
          <li>1 month training + 2 months real project internship</li>
          <li>ISO 9001:2015 Certified Institute</li>
        </ul>
      </div>
      <div className="pdf-learning-grid">
        <div><b>70%</b><span>Practical Labs</span></div>
        <div><b>1:1</b><span>Mentorship</span></div>
        <div><b>Real</b><span>Projects</span></div>
        <div><b>100%</b><span>Placement Support</span></div>
      </div>
    </section>
  );
}

const employers = [["A","amazon","Cloud & E-Commerce","18+ Placed"],["Z","ZOHO","Enterprise SaaS","32+ Placed"],["T","TCS","Global IT Consulting","45+ Placed"],["A","accenture","Strategy & Cloud","24+ Placed"],["C","Cognizant","Digital Engineering","20+ Placed"],["I","Infosys","Enterprise Tech","28+ Placed"],["W","wipro","Cloud Solutions","19+ Placed"],["H","HCLTech","Supercharging Progress","16+ Placed"],["B","BOSCH","AI & IoT Systems","14+ Placed"],["I","IBM","Cognitive Computing","12+ Placed"],["E","EY","Tax & Advisory","15+ Placed"],["F","freshworks","SaaS Customer Tech","10+ Placed"]];

export function CourseEmployers({ partners }) {
  return (
    <section className="pdf-section pdf-employers">
      <h2>Companies Our Students Work In</h2>
      <p className="employer-intro">Our alumni are hired by leading digital agencies, growth startups, and corporate tech enterprises across India.</p>
      <ul>
        {employers.map(([initial, name, industry, placed]) => (
          <li key={name}><span aria-hidden="true">{initial}</span><div><strong>{name}</strong><small>{industry}</small></div><small>{placed}</small></li>
        ))}
      </ul>
      <details className="recruitment-network">
        <summary>Where Do Our Students Work?</summary>
        <h3>Verified Recruitment Network</h3>
        <ul>{partners.map(partner => (
          <li key={partner.name}><span aria-hidden="true">{partner.name[0]}</span><div><strong>{partner.name}</strong><small>{partner.domain}</small></div></li>
        ))}</ul>
      </details>
    </section>
  );
}

export function AboutCounselling() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  async function submitEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('access_key', '4adc6bd7-434f-4489-97c7-9c87eb094cc3');
    data.set('subject', 'New counselling enquiry from Upsera About');
    setSubmitting(true);
    setMessage('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Enquiry failed');
      form.reset();
      setMessage('Thank you! Our team will contact you shortly.');
    } catch {
      setMessage('Could not send your enquiry. Please try again or call +91 93605 14241.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="pdf-section">
      <div className="pdf-counselling">
        <div>
          <h2>Your Career Growth Starts Here!</h2>
          <p>Master in-demand skills, build recruiter-ready portfolios, and unlock interviews across our 120+ corporate hiring network.</p>
        </div>
        <form onSubmit={submitEnquiry}>
          <h3>Join to Grow!</h3>
          <p>Our counselling mentor will reach out within 24 hours with a personalised roadmap.</p>
          <label>Full name<input name="name" autoComplete="name" required /></label>
          <label>Mobile number<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Interested track
            <select name="course" defaultValue="" required>
              <option value="" disabled>Select a course</option>
              {tracks.map(course => <option key={course}>{course}</option>)}
            </select>
          </label>
          <button className="pdf-button" disabled={submitting} type="submit">{submitting ? 'Sending…' : 'Schedule 1:1 Counselling Today'}</button>
          <p role="status">{message}</p>
        </form>
      </div>
    </section>
  );
}

const tracks = ['Digital Marketing', 'Full Stack Development', 'Video Editing', 'App Development', 'Personal Branding', 'UI/UX Design', 'Graphic Design'];
