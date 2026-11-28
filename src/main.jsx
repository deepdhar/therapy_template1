import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import './styles.css';

const photos = {
  portrait: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85',
  approach: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  room: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=85',
  nature: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85',
  detail: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
  consultation: '/images/teleconsultation.png',
};
const faqs = [
  ['What happens in a first session?', 'A first conversation is a chance to talk about what brings you here, ask questions, and see whether working together feels like a good fit. There is no expectation to have everything figured out beforehand.'],
  ['Do you offer online sessions?', 'Sessions may be offered online or in person depending on your location and the therapist’s availability. Add your actual format, service area, and accessibility details here.'],
  ['How do I know if therapy is right for me?', 'You do not need to be in crisis to reach out. A brief introductory conversation can help you decide whether therapy and this therapist feel like the right next step.'],
];
function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><a className="brand" href="#home">Your Name</a><nav className={open ? 'nav nav-open' : 'nav'}><a href="#about" onClick={() => setOpen(false)}>About</a><a href="#services" onClick={() => setOpen(false)}>How I can help</a><a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Book a consultation</a></nav><button className="mobile-menu" aria-label={open ? 'Close Menu' : 'Open Menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></header>;
}
function Footer() {
  return <footer className="footer"><div className="footer-content"><div><h2>Your Name</h2><p>Therapist · Your City<br/>Online and in-person sessions<br/><a href="mailto:hello@yourpractice.com">hello@yourpractice.com</a></p></div><div className="footer-credit"><span>Your Name</span><span>Professional details · <a href="#contact">Privacy & contact</a></span></div></div><p className="footer-note">This website shares general information and is not a substitute for therapy, diagnosis, or emergency support. If you are in immediate danger, contact local emergency services.</p></footer>;
}
function StatRow() {
  const items = [['01', 'A thoughtful pace', 'Space to explore things one step at a time'], ['02', 'A collaborative process', 'Your goals and perspective guide our work'], ['03', 'Care that is personal', 'A relationship built on respect and curiosity']];
  return <section className="stats" aria-label="What to expect">{items.map(([n, title, copy]) => <article className="stat" key={n}><span className="stat-symbol">{n}</span><h2>{title}</h2><p>{copy}</p></article>)}</section>;
}
function App() {
  const [faqOpen, setFaqOpen] = useState(-1);
  return <><Header/><main id="home">
    <section className="hero"><div className="hero-inner"><div className="hero-copy"><p className="eyebrow">THERAPY · YOUR CITY / ONLINE</p><h1>Make room for<br/><em>yourself.</em></h1><h2>A steady, compassionate space to understand what you’re carrying and find a way forward that feels like yours.</h2><a className="hero-cta" href="#contact">Schedule a first conversation</a></div><img className="portrait" src={photos.portrait} alt="Warm, welcoming therapist portrait"/></div></section>
    <section className="approach" id="about"><img src={photos.approach} alt="A calm, welcoming therapy room"/><div className="approach-content"><p className="eyebrow">A LITTLE ABOUT THIS SPACE</p><h2>Therapy, at your pace.</h2><div className="approach-columns"><article><h3>Curious, not judgmental</h3><p>You deserve a place where you can speak honestly and be met with care. We’ll make space for your experiences without rushing to fix or label them.</p></article><article><h3>Working together</h3><p>Therapy is a collaboration. We can notice patterns, explore what matters to you, and shape our work around your needs and goals as they change.</p></article></div></div></section>
    <StatRow/>
    <section className="cases" id="services"><p className="eyebrow">SUPPORT FOR THE SEASONS YOU’RE IN</p><h1>How I can help</h1><div className="case-grid"><article className="case-card"><span className="service-number">01</span><h3>Anxiety & overwhelm</h3><p>Make sense of anxious thoughts, stress, and the feeling that everything is asking too much of you.</p><a className="plain-link" href="#contact">Ask about support</a></article><article className="case-card"><span className="service-number">02</span><h3>Life changes</h3><p>Find room to reflect and steady yourself through transitions, uncertainty, grief, or a new chapter.</p><a className="plain-link" href="#contact">Ask about support</a></article><article className="case-card"><span className="service-number">03</span><h3>Relationships & self-worth</h3><p>Explore the ways you relate to others and yourself, and what you would like to feel different.</p><a className="plain-link" href="#contact">Ask about support</a></article></div><p className="services-note">Areas of focus shown are examples. Replace them with the therapist’s actual scope of practice.</p></section>
    <section className="showcase"><div className="showcase-image"><img src={photos.nature} alt="A quiet landscape suggesting space to pause"/><div className="showcase-caption">A SPACE TO PAUSE, REFLECT, AND BEGIN AGAIN</div></div></section>
    <section className="testimonials"><p className="eyebrow">WHAT OUR WORK MAKES ROOM FOR</p><h2>You don’t have to have the right words.</h2><div className="testimonial-grid"><article><h3>“We can start with what feels most present today, even if it’s hard to explain.”</h3><p>A first session can be a conversation, not a commitment.</p></article><article><h3>“There is no perfect way to do therapy.”</h3><p>We’ll check in together about what is and isn’t feeling useful.</p></article></div></section>
    <section className="contact" id="contact"><div className="contact-content"><p className="eyebrow">WHEN YOU FEEL READY</p><h2>Begin with a conversation.</h2><p>Reach out to ask a question or schedule an initial consultation. You can share as much or as little as you’d like in your first message.</p><a className="hero-cta" href="mailto:hello@yourpractice.com?subject=Consultation%20request">Get in touch</a><small>Replace this with your response time and booking details.</small></div><img src={photos.room} alt="A quiet, comfortable room"/></section>
    <section className="consultation" aria-labelledby="consultation-title"><img src={photos.consultation} alt="A therapist speaking with a client through a laptop video call"/><div className="consultation-overlay"><p className="eyebrow">ONLINE SESSIONS · YOUR SPACE</p><h2 id="consultation-title">Consultation</h2><p>Meet online for a first conversation and see whether working together feels right.</p><a href="mailto:hello@yourpractice.com?subject=Consultation%20request">Schedule a consultation <ArrowRight size={16}/></a></div></section>
    <section className="faq"><div className="faq-content"><p className="eyebrow">A FEW PRACTICAL DETAILS</p><h2>Questions, answered.</h2>{faqs.map(([q, a], i) => <article className="faq-item" key={q}><button aria-expanded={faqOpen === i} onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>{q}<span>{faqOpen === i ? '−' : '+'}</span></button>{faqOpen === i && <p>{a}</p>}</article>)}</div><img src={photos.detail} alt="A peaceful, private space"/><div className="subscribe"><h2>Practical information</h2><div className="practice-details"><p><b>Sessions</b><br/>Individual therapy · 50 minutes</p><p><b>Format</b><br/>Online / in person · Your City</p><p><b>Fees & insurance</b><br/>Add current rates and coverage details</p><p><b>Credentials</b><br/>Add verified qualifications and license details</p></div></div></section>
  </main><Footer/></>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
