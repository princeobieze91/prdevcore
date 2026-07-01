import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Wrench,
  ChevronRight,
  ChevronLeft,
  Star,
  User,
  Code,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Clock,
  X,
  Award,
  ShieldCheck,
  Check,
  Flame,
  Terminal,
  Rocket,
  TrendingUp,
  Shield,
  Search as SearchIcon,
  ArrowUp,
  Loader2
} from 'lucide-react';

import { services, projects, testimonials, founderProfile, techServiceProvider } from './data';
import { Project, Service, TechPlan } from './types';

export default function App() {
  // Navigation active tab
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'saas' | 'ecommerce' | 'lms'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<TechPlan | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  
  // Active section for nav highlighting
  const [activeSection, setActiveSection] = useState('hero');
  
  // Scroll progress indicator
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Show back to top button
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Auto scroll testimonials
  const [autoScrollTestimonials, setAutoScrollTestimonials] = useState(true);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Tech Plan subscription state
  const [selectedPlanId, setSelectedPlanId] = useState<string>('growth-scale');
  const [subscriptionBilling, setSubscriptionBilling] = useState<'monthly' | 'annual'>('monthly');

  // Intersection Observer for active section
  useEffect(() => {
    const sectionIds = ['hero-section', 'profile', 'services', 'projects', 'testimonials', 'tech-provider', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace('-section', '').replace('-provider', '');
          setActiveSection(id === 'hero-section' ? 'hero' : id);
        }
      });
    }, { rootMargin: '-50% 0px -50% 0px' });

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / totalHeight;
      setScrollProgress(Math.min(progress, 1));
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scrolling testimonials
  useEffect(() => {
    if (!autoScrollTestimonials) return;
    const interval = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoScrollTestimonials, testimonials.length]);

  // Scroll reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projects;
    return projects.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Selected plan for subscription
  const selectedPlanData = useMemo(() => {
    return techServiceProvider.plans.find(p => p.id === selectedPlanId) || techServiceProvider.plans[0];
  }, [selectedPlanId]);

  // Annual pricing discount
  const annualPrice = useMemo(() => {
    return Math.round(selectedPlanData.price * 10);
  }, [selectedPlanData]);

  const handleTestimonialNext = useCallback(() => {
    setAutoScrollTestimonials(false);
    setTestimonialIndex(prev => (prev + 1) % testimonials.length);
    setTimeout(() => setAutoScrollTestimonials(true), 10000);
  }, [testimonials.length]);

  const handleTestimonialPrev = useCallback(() => {
    setAutoScrollTestimonials(false);
    setTestimonialIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setAutoScrollTestimonials(true), 10000);
  }, [testimonials.length]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Transmission failed');
      }

      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactName('');
        setContactEmail('');
        setContactMessage('');
      }, 5000);
    } catch (err: any) {
      setFormError(err.message || 'Failed to submit. Please try again.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handlePlanSubscribe = (planId: string) => {
    const plan = techServiceProvider.plans.find(p => p.id === planId);
    if (plan) {
      setSelectedPlan(plan);
    }
  };

  const handleSubscribeFromModal = () => {
    if (!selectedPlan) return;
    const price = subscriptionBilling === 'annual' ? annualPrice : selectedPlanData.price;
    setContactMessage(
      `Hello Prince! I would like to subscribe to the "${selectedPlan.name}" infrastructure plan.\n\n` +
      `Billing: ${subscriptionBilling === 'annual' ? 'Annual' : 'Monthly'}\n` +
      `Price: $${subscriptionBilling === 'annual' ? annualPrice.toLocaleString() : selectedPlanData.price.toLocaleString()}${subscriptionBilling === 'annual' ? '/year' : '/month'}\n\n` +
      `Please send me the onboarding details to get started.`
    );
    setSelectedPlan(null);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper function to render correct Lucide icon
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard': return <LayoutDashboard className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'Rocket': return <Rocket className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'Search': return <SearchIcon className="w-5 h-5" />;
      default: return <Code className="w-5 h-5" />;
    }
  };

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'profile', label: 'ABOUT' },
    { id: 'services', label: 'SERVICES' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'testimonials', label: 'TESTIMONIALS' },
    { id: 'tech-provider', label: 'INFRASTRUCTURE' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <div className="bg-industrial-bg text-industrial-ink font-sans min-h-screen selection:bg-industrial-accent selection:text-industrial-bg" id="app-wrapper">
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[100] bg-zinc-900" aria-hidden="true">
        <div 
          className="h-full bg-industrial-accent transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Container Wrapper */}
      <div className="max-w-[1400px] mx-auto border-x border-zinc-800 min-h-screen flex flex-col justify-between" id="guideline-container">
        
        {/* UPPER BANNER WIRE */}
        <div className="border-b border-zinc-800 px-4 py-2 flex justify-between items-center text-[10px] tracking-widest text-zinc-500 font-mono" id="top-wire">
          <div>// SPECIFICATION v2.2 // PR.DEV.CORE — FULL-STACK TECH SERVICE PROVIDER</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-industrial-accent animate-pulse"></span>
            <span>SYSTEMS ONLINE</span>
          </div>
        </div>

        {/* HEADER SECTION */}
        <header className="px-6 py-6 md:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 sticky top-0 bg-industrial-bg/95 backdrop-blur-sm z-40" id="header-main" role="banner">
          <div className="flex items-center gap-3" id="header-logo-container">
            <div className="w-11 h-11 border border-zinc-700 bg-industrial-card flex items-center justify-center relative group" id="brand-logo-img">
              <img 
                src="/src/assets/images/prdevcore_logo_new_1782527942935.jpg" 
                alt="PrDevCore Tech Logo" 
                className="w-full h-full object-cover grayscale"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="font-bold text-industrial-accent text-lg">PR</div>`;
                  }
                }}
              />
              <div className="absolute inset-0 border border-industrial-accent/0 group-hover:border-industrial-accent/50 transition-colors pointer-events-none"></div>
            </div>
            
            <div>
              <div className="font-display font-bold text-2xl tracking-tight text-white leading-none uppercase" id="brand-title">
                P<span className="text-industrial-accent">R</span>.D<span className="text-industrial-accent">E</span>V.CORE <span className="text-industrial-accent font-mono text-sm tracking-widest ml-2">// TECH</span>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-mono tracking-wider uppercase" id="header-navigation" role="navigation" aria-label="Main navigation">
            {navItems.slice(1).map(item => (
              <a 
                key={item.id}
                href={`#${item.id === 'tech-provider' ? 'tech-provider' : item.id}`}
                className={`transition ${
                  activeSection === item.id 
                    ? 'text-industrial-accent font-bold' 
                    : 'text-zinc-400 hover:text-industrial-accent'
                }`}
                aria-current={activeSection === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* HERO AREA - Full width, no estimator widget */}
        <section className="border-b border-zinc-800" id="hero-section" aria-label="Hero introduction">
          <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center min-h-[70vh] reveal-on-scroll" id="hero-main-content">
            <div className="max-w-4xl mx-auto w-full space-y-8">
              <div className="space-y-6" id="hero-headlines">
                <div className="inline-flex items-center gap-2 text-[11px] tracking-widest text-zinc-400 font-mono uppercase bg-zinc-900 border border-zinc-800 px-3 py-1.5" id="hero-sublabel">
                  <Terminal className="w-3.5 h-3.5 text-industrial-accent" />
                  Elite Technology Service Provider
                </div>
                
                <h1 className="text-6xl sm:text-7xl xl:text-8xl font-display font-bold uppercase tracking-tight leading-[0.85] text-white" id="hero-big-heading">
                  ENGINEERED<br />
                  WITH INTEGRITY
                </h1>
                
                <p className="text-sm md:text-base leading-relaxed text-zinc-400 max-w-2xl font-mono" id="hero-intro">
                  PrDevCore Tech is a full-spectrum technology service provider — from custom software engineering and AI integration to cloud infrastructure, 24/7 monitoring, and managed hosting. We own the complete lifecycle of your digital products so you can focus on your business.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4" id="hero-cta-row">
                <a 
                  href="#services"
                  className="bg-industrial-accent hover:bg-red-700 text-white font-bold text-xs uppercase py-3.5 px-6 tracking-widest font-mono transition-colors inline-block"
                >
                  EXPLORE SERVICES
                </a>
                <a 
                  href="#contact"
                  className="border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400 hover:text-white font-bold text-xs uppercase py-3.5 px-6 tracking-widest font-mono transition inline-block"
                >
                  START A PROJECT
                </a>
              </div>

              {/* Stat Grid */}
              <div className="grid grid-cols-3 gap-0 border-t border-zinc-800 pt-8 mt-8 text-left max-w-2xl" id="hero-stats-row">
                <div className="border-r border-zinc-800/60 pr-6" id="stat-1">
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">EXPERIENCE</div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">{founderProfile.experienceYears}+ YRS</div>
                </div>
                <div className="border-r border-zinc-800/60 px-6" id="stat-2">
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">COMPLETED</div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">{founderProfile.completedProjects}+ PRODUCTS</div>
                </div>
                <div className="pl-6" id="stat-3">
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">SATISFACTION</div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-industrial-accent tracking-tight">{founderProfile.clientSatisfaction}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: SOLE PERPETRATOR PROFILE */}
        <section className="border-b border-zinc-800 py-16 px-6 md:px-12 lg:px-16 reveal-on-scroll" id="profile" aria-label="Founder profile">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="profile-grid">
            
            {/* Left Bio and Title */}
            <div className="lg:col-span-7 space-y-6" id="profile-left">
              <div className="space-y-2" id="profile-heading-group">
                <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// PRINCIPAL ARCHITECT</span>
                <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="profile-heading">
                  SOLE PERPETRATOR PROFILE
                </h2>
                <div className="h-[2px] w-16 bg-industrial-accent" id="profile-accent-line"></div>
              </div>

              <div className="space-y-4 text-zinc-400 text-sm md:text-base leading-relaxed font-mono" id="profile-bio-text">
                <p className="font-bold text-white text-lg border-l-2 border-industrial-accent pl-4" id="founder-quote">
                  "{founderProfile.bioIntro}"
                </p>
                <p id="founder-full-bio">
                  {founderProfile.fullBio}
                </p>
                <div className="bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs text-zinc-400 space-y-2" id="founder-philosophy-box">
                  <div className="text-[10px] text-zinc-500 font-bold tracking-widest flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-industrial-accent" />
                    ENGINEERING PHILOSOPHY
                  </div>
                  <p className="italic">
                    "{founderProfile.philosophy}"
                  </p>
                </div>
              </div>

              {/* Skills Matrix Grid */}
              <div className="space-y-4 pt-6 border-t border-zinc-800" id="profile-skills-section">
                <h3 className="text-xs font-mono uppercase tracking-widest text-white font-bold flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-industrial-accent" />
                  SYSTEM EXPERTISE MATRIX
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="profile-skills-grid">
                  {founderProfile.skills.map((skillGroup, idx) => (
                    <div key={idx} className="border border-zinc-800 bg-industrial-card/40 p-4" id={`expert-card-${idx}`}>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-white font-bold border-b border-zinc-800 pb-2 mb-3">
                        {skillGroup.category}
                      </p>
                      <ul className="space-y-2" id={`expert-list-${idx}`}>
                        {skillGroup.list.map((skill, skillIdx) => (
                          <li key={skillIdx} className="text-[11px] text-zinc-400 font-mono flex items-start gap-1.5 leading-tight">
                            <span className="text-industrial-accent mt-0.5 font-bold">+</span>
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Headshot Frame & Verification Panel */}
            <div className="lg:col-span-5 space-y-6" id="profile-right">
              <div className="border border-zinc-800 p-2 bg-zinc-950 max-w-sm mx-auto" id="profile-headshot-container">
                <div className="aspect-square bg-zinc-900 border border-zinc-800 overflow-hidden relative group" id="profile-image-frame">
                  <img 
                    src={founderProfile.avatarUrl} 
                    alt="Prince Obieze, Principal Software Architect" 
                    className="w-full h-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-zinc-900 text-zinc-500 flex flex-col items-center justify-center font-bold font-mono p-4 text-center">
                            <User class="w-12 h-12 text-industrial-accent mb-2" />
                            <span>PRINCE OBIEZE</span>
                            <span class="text-[10px] text-zinc-600">ARCHITECT</span>
                          </div>
                        `;
                      }
                    }}
                  />
                  
                  <div className="absolute top-3 right-3 bg-industrial-bg/90 border border-zinc-800 text-[9px] font-mono px-2 py-0.5 tracking-wider text-zinc-400" id="avatar-watermark">
                    LOC: W.AFRICA
                  </div>
                </div>

                <div className="border-t border-zinc-800 mt-2 p-3 text-left space-y-1.5 bg-zinc-900/60" id="profile-meta-panel">
                  <div className="flex justify-between items-center" id="meta-row-1">
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">VERIFIED FOUNDER:</span>
                    <span className="text-[10px] font-mono text-emerald-500 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      SECURE ID
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 font-mono" id="meta-row-2">
                    NAME: PRINCE OBIEZE <br />
                    ROLE: LEAD ARCHITECT & FOUNDER <br />
                    FINGERPRINT: PrD.Core.91A8bZ
                  </div>
                </div>
              </div>

              {/* Verification & Trust badges */}
              <div className="border border-zinc-800 bg-zinc-950 p-6 space-y-4 max-w-sm mx-auto" id="profile-trust-box">
                <div className="text-center font-mono text-xs text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">
                  SECURE CHANNELS
                </div>
                
                <div className="grid grid-cols-2 gap-2" id="trust-socials-grid">
                  <a 
                    href={founderProfile.socials.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="border border-zinc-800 hover:border-zinc-700 bg-industrial-card/50 p-3 hover:bg-zinc-900 flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition"
                    aria-label="Visit GitHub profile"
                  >
                    <Github className="w-4 h-4 text-industrial-accent" />
                    GITHUB
                  </a>
                  <a 
                    href={founderProfile.socials.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="border border-zinc-800 hover:border-zinc-700 bg-industrial-card/50 p-3 hover:bg-zinc-900 flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition"
                    aria-label="Visit LinkedIn profile"
                  >
                    <Linkedin className="w-4 h-4 text-industrial-accent" />
                    LINKEDIN
                  </a>
                </div>

                <a 
                  href={`mailto:${founderProfile.socials.email}`}
                  className="w-full border border-zinc-800 hover:border-zinc-700 bg-zinc-900/80 hover:bg-zinc-900 py-2.5 flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition"
                  aria-label="Send email to founder"
                >
                  <Mail className="w-4 h-4 text-industrial-accent" />
                  {founderProfile.socials.email}
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION: SERVICES LIST */}
        <section className="border-b border-zinc-800 py-16 px-6 md:px-12 lg:px-16 bg-zinc-950/20 reveal-on-scroll" id="services" aria-label="Software services">
          <div className="max-w-5xl mx-auto text-center space-y-4 mb-14" id="services-header-box">
            <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// BUSINESS CAPABILITIES</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="services-heading-title">
              CUSTOM SOFTWARE SERVICES
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto font-mono" id="services-heading-desc">
              As a full-stack technology service provider, we own the complete lifecycle of your digital products. From architecture and development to deployment, infrastructure management, and 24/7 monitoring — no templated shortcuts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="services-cards-grid">
            {services.map((service, idx) => (
              <div 
                key={service.id} 
                className="border border-zinc-800 bg-industrial-card hover:border-industrial-accent transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
                id={`service-block-${service.id}`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="h-[2px] bg-zinc-800 group-hover:bg-industrial-accent transition-colors w-full"></div>

                <div className="p-6 sm:p-8 space-y-6 flex-1" id={`service-body-${service.id}`}>
                  <div className="flex justify-between items-start" id={`service-head-${service.id}`}>
                    <div className="w-10 h-10 border border-zinc-800 bg-zinc-900 flex items-center justify-center text-industrial-accent" id={`service-icon-container-${service.id}`}>
                      {renderServiceIcon(service.iconName)}
                    </div>
                    <div className="text-right font-mono" id={`service-price-box-${service.id}`}>
                      <span className="text-[9px] text-zinc-500 uppercase tracking-wider block">TIMELINE</span>
                      <span className="text-xl font-bold text-industrial-accent">~{service.deliveryDays} DAYS</span>
                    </div>
                  </div>

                  <div className="space-y-2" id={`service-titles-${service.id}`}>
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight group-hover:text-industrial-accent transition-colors" id={`service-title-${service.id}`}>
                      {service.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-mono leading-relaxed" id={`service-description-${service.id}`}>
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2" id={`service-badges-${service.id}`}>
                    {service.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx} 
                        className="text-[9px] font-mono px-2 py-0.5 border border-zinc-800 bg-zinc-950 text-zinc-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 pt-4 border-t border-zinc-800/60" id={`service-features-${service.id}`}>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">DELIVERABLES INCLUDED:</span>
                    <ul className="space-y-1.5" id={`service-feat-list-${service.id}`}>
                      {service.features.map((feature, featIdx) => (
                        <li key={featIdx} className="text-xs text-zinc-400 font-mono flex items-start gap-2">
                          <span className="text-industrial-accent font-bold">+</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-zinc-800 bg-zinc-950 px-6 py-4 flex justify-between items-center text-xs font-mono" id={`service-footer-${service.id}`}>
                  <span className="text-zinc-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-industrial-accent" />
                    ~{service.deliveryDays} DAYS
                  </span>
                  
                  <div className="flex gap-2" id={`service-cta-buttons-${service.id}`}>
                    <button 
                      onClick={() => setSelectedService(service)}
                      className="border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-[10px] text-zinc-300 font-bold uppercase py-1.5 px-3 tracking-wider cursor-pointer"
                      id={`service-more-details-${service.id}`}
                      aria-label={`View specifications for ${service.title}`}
                    >
                      SPECS
                    </button>
                    <a 
                      href="#contact"
                      className="bg-industrial-accent hover:bg-red-700 text-white text-[10px] font-bold uppercase py-1.5 px-3 tracking-wider inline-block cursor-pointer"
                      id={`service-contact-${service.id}`}
                      aria-label={`Inquire about ${service.title}`}
                    >
                      INQUIRE
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* SECTION: PROJECT GALLERY */}
        <section className="border-b border-zinc-800 py-16 px-6 md:px-12 lg:px-16 reveal-on-scroll" id="projects" aria-label="Project gallery">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-zinc-800" id="projects-header-block">
            <div className="space-y-2 max-w-xl" id="projects-headline-group">
              <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// DESIGN VARIATIONS & RUNS</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="projects-title-gallery">
                PROJECT GALLERY
              </h2>
              <p className="text-zinc-400 text-sm font-mono" id="projects-desc-gallery">
                Actual dynamic web portals built with strict, custom layouts. Grid alignment verified on absolute metrics.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-[10px] font-mono" id="projects-category-filters" role="tablist" aria-label="Filter projects by category">
              {(['all', 'saas', 'ecommerce', 'lms'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`border py-2 px-3.5 tracking-wider uppercase cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-industrial-accent border-industrial-accent text-white font-bold'
                      : 'border-zinc-800 bg-industrial-card text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                  id={`filter-${cat}`}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                >
                  {cat === 'all' ? 'ALL ARCHITECTURES' : cat === 'lms' ? 'LMS SYSTEM' : `${cat.toUpperCase()} PLATFORM`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-gallery-grid">
            {filteredProjects.map((project, idx) => (
              <div 
                key={project.id} 
                className="border border-zinc-800 bg-industrial-card flex flex-col justify-between group overflow-hidden"
                id={`project-block-${project.id}`}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="aspect-video bg-zinc-900 overflow-hidden relative border-b border-zinc-800" id={`project-img-frame-${project.id}`}>
                  <img 
                    src={project.imagePath} 
                    alt={`Screenshot of ${project.title}`} 
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-zinc-950 flex flex-col items-center justify-center text-zinc-500 font-mono p-4 text-center text-xs">
                            <span class="text-industrial-accent mb-2 font-bold">// ${project.category.toUpperCase()}</span>
                            <span>${project.title}</span>
                          </div>
                        `;
                      }
                    }}
                  />
                  
                  <span className="absolute top-3 left-3 bg-zinc-950 border border-zinc-800 text-[8px] font-mono tracking-widest text-zinc-400 px-2 py-0.5" id={`project-label-${project.id}`}>
                    // {project.category.toUpperCase()}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between" id={`project-body-wrapper-${project.id}`}>
                  <div className="space-y-3" id={`project-info-${project.id}`}>
                    <h3 className="text-base font-bold text-white uppercase tracking-tight group-hover:text-industrial-accent transition-colors" id={`project-title-${project.id}`}>
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-industrial-accent italic font-mono" id={`project-quote-${project.id}`}>
                      "{project.tagline}"
                    </p>
                    <p className="text-xs text-zinc-400 font-mono leading-relaxed" id={`project-summary-${project.id}`}>
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 mt-6 border-t border-zinc-800/80" id={`project-foot-${project.id}`}>
                    
                    <div className="flex flex-wrap gap-1" id={`project-tech-list-${project.id}`}>
                      {project.techStack.map((tech, techIdx) => (
                        <span 
                          key={techIdx} 
                          className="text-[8px] font-mono px-1.5 py-0.5 bg-zinc-950 border border-zinc-800 text-zinc-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-zinc-800/60 bg-zinc-950 text-center font-mono" id={`project-metrics-${project.id}`}>
                      {project.metrics.map((metric, metricIdx) => (
                        <div key={metricIdx} className="border-r border-zinc-800/50 last:border-0" id={`project-metric-item-${project.id}-${metricIdx}`}>
                          <p className="text-xs font-bold text-white">{metric.value}</p>
                          <p className="text-[8px] text-zinc-500 tracking-tight block truncate uppercase">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="w-full text-center border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-300 hover:text-white font-mono text-[10px] uppercase font-bold py-2.5 transition cursor-pointer"
                      id={`project-more-btn-${project.id}`}
                      aria-label={`View case study for ${project.title}`}
                    >
                      VIEW CASE STUDY DATA
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* SECTION: CLIENT TESTIMONIALS */}
        <section className="border-b border-zinc-800 py-16 px-6 md:px-12 lg:px-16 bg-zinc-950/20 reveal-on-scroll" id="testimonials" aria-label="Client testimonials">
          <div className="max-w-4xl mx-auto space-y-12" id="testimonials-main-wrapper">
            
            <div className="text-center space-y-2" id="testimonials-titles-box">
              <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// CLIENT TESTIMONIALS</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="testimonials-section-title">
                OUTCOME CORROBORATION
              </h2>
              <div className="h-[2px] w-12 bg-industrial-accent mx-auto" id="testimonials-bar"></div>
            </div>

            <div className="border border-zinc-800 bg-industrial-card p-6 md:p-10 space-y-8 relative overflow-hidden" id="active-review-container">
              
              <div className="absolute top-0 left-0 w-full h-[2px] bg-zinc-800" aria-hidden="true">
                <div className="h-full bg-industrial-accent animate-scroll-indicator" />
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4" id="review-meta-bar">
                <div className="flex items-center gap-1" id="stars-row">
                  {[...Array(testimonials[testimonialIndex].rating)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 text-industrial-accent fill-industrial-accent" />
                  ))}
                </div>
                
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold tracking-widest uppercase bg-zinc-900 border border-zinc-800 text-emerald-500 px-3 py-1" id="verified-stamp">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  VERIFIED INTEGRATION RELEASE
                </span>
              </div>

              <div className="transition-opacity duration-300" key={testimonialIndex}>
                <p className="text-sm md:text-base italic leading-relaxed text-zinc-300 font-mono" id="review-body-text">
                  "{testimonials[testimonialIndex].reviewText}"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-zinc-800 font-mono text-xs" id="review-client-footer">
                <div className="flex items-center gap-3" id="client-info-col">
                  <div className="w-9 h-9 border border-zinc-700 bg-zinc-900 text-industrial-accent flex items-center justify-center font-bold font-mono text-sm" id="client-avatar-block">
                    {testimonials[testimonialIndex].clientName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white text-xs uppercase">{testimonials[testimonialIndex].clientName}</p>
                    <p className="text-[10px] text-zinc-500">
                      {testimonials[testimonialIndex].role}, <span className="text-industrial-accent">{testimonials[testimonialIndex].companyName}</span>
                    </p>
                  </div>
                </div>

                <div className="md:text-right flex flex-col justify-center" id="client-scope-col">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-wider">PROJECT DELIVERED</span>
                  <span className="text-white text-xs font-bold uppercase">{testimonials[testimonialIndex].projectType}</span>
                </div>
              </div>

            </div>

            <div className="flex items-center justify-center gap-4 text-xs font-mono" id="testimonials-controls">
              <button 
                onClick={handleTestimonialPrev}
                className="border border-zinc-800 hover:border-zinc-700 bg-industrial-card hover:bg-zinc-900 p-2 text-zinc-400 hover:text-white transition cursor-pointer"
                id="review-prev-btn"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-zinc-500">
                RUN {testimonialIndex + 1} OF {testimonials.length}
              </span>
              <button 
                onClick={handleTestimonialNext}
                className="border border-zinc-800 hover:border-zinc-700 bg-industrial-card hover:bg-zinc-900 p-2 text-zinc-400 hover:text-white transition cursor-pointer"
                id="review-next-btn"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>

        {/* SECTION: TECH SERVICE PROVIDER - INFRASTRUCTURE & CLOUD SERVICES */}
        <section className="border-b border-zinc-800 py-16 px-6 md:px-12 lg:px-16 bg-zinc-950/30 reveal-on-scroll" id="tech-provider" aria-label="Tech service provider infrastructure plans">
          <div className="max-w-6xl mx-auto space-y-12" id="tech-provider-wrapper">
            
            <div className="text-center space-y-2 max-w-3xl mx-auto" id="tech-provider-header">
              <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// INFRASTRUCTURE AS A SERVICE</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="tech-provider-title">
                {techServiceProvider.title}
              </h2>
              <p className="text-sm text-zinc-400 font-bold italic font-mono mt-2" id="tech-provider-tagline">
                "{techServiceProvider.tagline}"
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl mx-auto font-mono leading-relaxed mt-4" id="tech-provider-desc">
                {techServiceProvider.description}
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center items-center gap-3 font-mono text-xs" id="billing-toggle">
              <button
                onClick={() => setSubscriptionBilling('monthly')}
                className={`px-4 py-2 border uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                  subscriptionBilling === 'monthly'
                    ? 'bg-industrial-accent border-industrial-accent text-white'
                    : 'border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
                aria-pressed={subscriptionBilling === 'monthly'}
              >
                MONTHLY
              </button>
              <button
                onClick={() => setSubscriptionBilling('annual')}
                className={`px-4 py-2 border uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                  subscriptionBilling === 'annual'
                    ? 'bg-industrial-accent border-industrial-accent text-white'
                    : 'border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
                aria-pressed={subscriptionBilling === 'annual'}
              >
                ANNUAL <span className="text-emerald-400 ml-1 text-[9px]">(-17%)</span>
              </button>
            </div>

            {/* Plan Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="tech-plans-grid">
              {techServiceProvider.plans.map((plan, idx) => {
                const isSelected = selectedPlanId === plan.id;
                const displayPrice = subscriptionBilling === 'annual' && plan.priceLabel === '/month'
                  ? Math.round(plan.price * 10)
                  : plan.price;
                const displayLabel = subscriptionBilling === 'annual' && plan.priceLabel === '/month'
                  ? '/year' : plan.priceLabel;

                return (
                  <div 
                    key={plan.id}
                    className={`border flex flex-col transition-all duration-300 group ${
                      isSelected
                        ? 'border-industrial-accent ring-1 ring-industrial-accent/40'
                        : plan.popular ? 'border-yellow-600/50' : 'border-zinc-800 hover:border-zinc-700'
                    } bg-industrial-card`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                    id={`plan-card-${plan.id}`}
                  >
                    {plan.popular && (
                      <div className="bg-yellow-600 text-[8px] font-mono text-center py-1 uppercase tracking-widest font-bold text-black">
                        ★ MOST POPULAR CHOICE
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col space-y-5">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 border flex items-center justify-center`} style={{ borderColor: plan.color, color: plan.color }}>
                            {renderServiceIcon(plan.iconName)}
                          </div>
                          <h3 className="text-sm font-bold text-white uppercase tracking-tight">{plan.name}</h3>
                        </div>
                      </div>

                      <div className="border-t border-zinc-800 pt-3">
                        <p className="text-[9px] text-zinc-500 font-mono uppercase">{plan.subtitle}</p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-3xl font-display font-bold text-white">${displayPrice.toLocaleString()}</span>
                          <span className="text-xs text-zinc-400 font-mono">{displayLabel}</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-zinc-400 font-mono leading-relaxed">
                        {plan.description}
                      </p>

                      <div className="space-y-1.5 flex-1" id={`plan-features-${plan.id}`}>
                        <span className="text-[8px] text-zinc-500 font-mono uppercase tracking-wider font-bold block border-b border-zinc-800 pb-1.5">
                          CAPABILITIES INCLUDED
                        </span>
                        <ul className="space-y-1">
                          {plan.features.map((feature, featIdx) => (
                            <li key={featIdx} className="text-[9px] text-zinc-400 font-mono flex items-start gap-1.5 leading-tight">
                              <span className="text-emerald-500 mt-0.5 shrink-0">+</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedPlanId(plan.id);
                          handlePlanSubscribe(plan.id);
                        }}
                        className={`w-full py-2.5 text-[10px] font-bold uppercase tracking-widest font-mono transition-colors cursor-pointer border ${
                          isSelected
                            ? 'bg-industrial-accent border-industrial-accent text-white hover:bg-red-700'
                            : 'border-zinc-700 text-zinc-300 hover:bg-zinc-900 hover:text-white'
                        }`}
                        aria-label={`Subscribe to ${plan.name} plan`}
                      >
                        {isSelected ? 'SUBSCRIBE NOW' : 'SELECT PLAN'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust indicators */}
            <div className="border border-zinc-800 bg-zinc-950 p-6 text-center" id="tech-provider-trust">
              <div className="flex flex-wrap justify-center gap-6 text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  SOC 2 Ready
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  99.99% Uptime SLA
                </span>
                <span className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-industrial-accent" />
                  Auto-Scaling Infrastructure
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-industrial-accent" />
                  24/7 Monitoring
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: CONTACT CONSOLE */}
        <section className="py-16 px-6 md:px-12 lg:px-16 border-b border-zinc-800 reveal-on-scroll" id="contact" aria-label="Contact form">
          <div className="max-w-[800px] mx-auto space-y-8" id="contact-form-section">
            
            <div className="text-center space-y-2" id="contact-headings">
              <span className="text-[11px] font-mono uppercase tracking-widest text-industrial-accent">// COMMUNICATIONS PIPELINE</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase text-white tracking-tight" id="contact-section-title">
                SECURE CONTACT CONSOLE
              </h2>
              <p className="text-zinc-400 text-sm font-mono" id="contact-section-desc">
                Initiate contract discussions. Submit your scope credentials below to establish a direct connection. Or email directly: <a href="mailto:princeobieze91@gmail.com" className="text-industrial-accent hover:underline">princeobieze91@gmail.com</a>
              </p>
            </div>

            <div className="border border-zinc-800 bg-industrial-card p-6 sm:p-8" id="contact-panel">
              {formSubmitted ? (
                <div className="p-8 text-center space-y-4 font-mono text-xs border border-emerald-800 bg-emerald-950/20 text-emerald-400" id="form-success-banner" role="alert">
                  <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500" />
                  <p className="font-bold text-sm uppercase">TRANSMISSION SECURED</p>
                  <p className="max-w-md mx-auto leading-relaxed">
                    Thank you. Your scope details have been registered. Prince will review the system metrics and contact you via secure email within 12 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-mono text-xs" id="secure-form" aria-label="Contact form">
                  {formError && (
                    <div className="border border-red-800 bg-red-950/20 p-3 text-red-400 text-center" role="alert">
                      {formError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="form-top-row">
                    <div className="space-y-2" id="form-field-name">
                      <label htmlFor="input-name" className="text-zinc-500 uppercase font-bold block">CLIENT IDENTIFIER (NAME)</label>
                      <input 
                        id="input-name"
                        type="text" 
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g., JENKINS, LUMINA"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-industrial-accent text-white py-3 px-4 font-mono focus:outline-none"
                        aria-required="true"
                      />
                    </div>
                    
                    <div className="space-y-2" id="form-field-email">
                      <label htmlFor="input-email" className="text-zinc-500 uppercase font-bold block">SECURE ENDPOINT (EMAIL)</label>
                      <input 
                        id="input-email"
                        type="email" 
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="e.g., CLIENT@COMPANY.COM"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-industrial-accent text-white py-3 px-4 font-mono focus:outline-none"
                        aria-required="true"
                      />
                    </div>
                  </div>

                  <div className="space-y-2" id="form-field-message">
                    <div className="flex justify-between items-center" id="message-label-bar">
                      <label htmlFor="input-message" className="text-zinc-500 uppercase font-bold block">SCOPE CREDENTIALS / REQUIREMENTS DESCRIPTION</label>
                      <span className="text-[9px] text-zinc-600">ENCRYPTED ENTRY</span>
                    </div>
                    <textarea 
                      id="input-message"
                      required
                      rows={6}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Describe your project requirements and objectives..."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-industrial-accent text-white py-3 px-4 font-mono focus:outline-none resize-y"
                      aria-required="true"
                    ></textarea>
                  </div>

                  <div className="pt-2" id="form-submit-row">
                    <button 
                      type="submit" 
                      disabled={formSubmitting}
                      className="w-full bg-industrial-accent hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest py-4 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      id="submit-form-btn"
                    >
                      {formSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          TRANSMITTING...
                        </>
                      ) : (
                        'TRANSMIT DATA TO FOUNDER'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </section>

        {/* FOOTER SECTION */}
        <footer className="px-6 py-8 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] tracking-wider font-mono text-zinc-500 uppercase border-t border-zinc-800 bg-zinc-950/40" id="footer-main" role="contentinfo">
          <div>© 2026 PR.DEV.CORE // TECH SERVICE PROVIDER. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-industrial-accent transition" aria-label="Back to top">BACK TO TOP ↑</a>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>STATUS: AVAILABLE FOR CONTRACT</span>
            </div>
          </div>
        </footer>

      </div>

      {/* FULL CASE STUDY MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" id="case-study-modal" role="dialog" aria-modal="true" aria-label={`Case study: ${selectedProject.title}`}>
          <div className="bg-industrial-card border border-zinc-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto font-mono text-xs text-zinc-300 shadow-2xl" id="modal-container">
            
            <div className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center bg-zinc-950" id="modal-header">
              <div>
                <span className="text-[10px] text-industrial-accent">// CASE STUDY</span>
                <h4 className="text-base font-bold text-white uppercase tracking-tight">{selectedProject.title}</h4>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="border border-zinc-800 p-2 text-zinc-500 hover:text-white hover:bg-zinc-900 transition cursor-pointer"
                title="Close case study details"
                id="close-modal-btn"
                aria-label="Close case study modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6" id="modal-content">
              <div className="aspect-video bg-zinc-900 overflow-hidden border border-zinc-800" id="modal-image-frame">
                <img 
                  src={selectedProject.imagePath} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover grayscale"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<div class="w-full h-full bg-zinc-950 flex items-center justify-center text-zinc-600">// PREVIEW ERROR</div>`;
                    }
                  }}
                />
              </div>

              <div className="space-y-2" id="modal-summary-box">
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">PROJECT OVERVIEW</span>
                <p className="text-xs text-white leading-relaxed font-bold italic">
                  "{selectedProject.tagline}"
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 border-y border-zinc-800 py-4 bg-zinc-950 text-center" id="modal-metrics-grid">
                {selectedProject.metrics.map((metric, idx) => (
                  <div key={idx} className="border-r border-zinc-800 last:border-0" id={`modal-metric-${idx}`}>
                    <p className="text-sm font-bold text-industrial-accent">{metric.value}</p>
                    <p className="text-[9px] text-zinc-500 uppercase tracking-tight">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4" id="modal-meta-specs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-zinc-400" id="modal-metadata-table">
                  <div>
                    <span className="text-zinc-500 block uppercase font-bold">TIMELINE IN PRODUCTION:</span>
                    <span className="text-white uppercase font-bold">{selectedProject.timeline}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase font-bold">ENGINEERING ROLE:</span>
                    <span className="text-white uppercase font-bold">{selectedProject.role}</span>
                  </div>
                </div>

                <div className="space-y-2" id="modal-tech-stack-box">
                  <span className="text-zinc-500 block uppercase font-bold">COMPILER STACK / PACKAGES INCLUDED:</span>
                  <div className="flex flex-wrap gap-1" id="modal-tech-stack">
                    {selectedProject.techStack.map((tech, idx) => (
                      <span key={idx} className="text-[9px] font-mono px-2 py-0.5 bg-zinc-950 border border-zinc-800 text-zinc-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            <div className="border-t border-zinc-800 px-6 py-4 flex justify-end gap-2 bg-zinc-950" id="modal-footer-actions">
              <button 
                onClick={() => setSelectedProject(null)}
                className="border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400 hover:text-white font-bold uppercase text-[10px] py-2 px-4 cursor-pointer"
                id="modal-close-action"
              >
                CLOSE REPORT
              </button>
              <a 
                href="#contact"
                className="bg-industrial-accent hover:bg-red-700 text-white font-bold uppercase text-[10px] py-2 px-4 inline-block"
                id="modal-contact"
              >
                INQUIRE ABOUT THIS PROJECT
              </a>
            </div>

          </div>
        </div>
      )}

      {/* SERVICE SPEC MODAL */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" id="service-spec-modal" role="dialog" aria-modal="true" aria-label={`Service specification: ${selectedService.title}`}>
          <div className="bg-industrial-card border border-zinc-800 max-w-xl w-full font-mono text-xs text-zinc-300 shadow-2xl" id="spec-modal-container">
            
            <div className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center bg-zinc-950" id="spec-modal-header">
              <div>
                <span className="text-[10px] text-industrial-accent">// CAPABILITY SPECIFICATION</span>
                <h4 className="text-base font-bold text-white uppercase tracking-tight">{selectedService.title}</h4>
              </div>
              <button 
                onClick={() => setSelectedService(null)}
                className="border border-zinc-800 p-2 text-zinc-500 hover:text-white hover:bg-zinc-900 transition cursor-pointer"
                title="Close specifications modal"
                id="close-spec-btn"
                aria-label="Close service specification modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6" id="spec-modal-body">
              <div className="space-y-2" id="spec-modal-overview">
                <span className="text-zinc-500 block uppercase font-bold">DETAILED DEPLOYMENT WORKFLOW</span>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  {selectedService.fullDescription}
                </p>
              </div>

              <div className="space-y-2" id="spec-modal-deliverables">
                <span className="text-zinc-500 block uppercase font-bold">ARCHITECTURAL DELIVERABLES</span>
                <ul className="space-y-2" id="spec-modal-deliverables-list">
                  {selectedService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-zinc-400">
                      <span className="text-industrial-accent font-bold mt-0.5">+</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-zinc-800 pt-4 grid grid-cols-2 gap-4 text-center font-mono text-[11px]" id="spec-modal-metrics">
                <div className="border border-zinc-800 bg-zinc-950 p-2">
                  <span className="text-zinc-500 block uppercase">SCOPE TYPE</span>
                  <span className="text-white font-bold text-sm uppercase">FULL CUSTOM BUILD</span>
                </div>
                <div className="border border-zinc-800 bg-zinc-950 p-2">
                  <span className="text-zinc-500 block uppercase">EST. BASE TIMELINE</span>
                  <span className="text-industrial-accent font-bold text-sm">{selectedService.deliveryDays} DAYS</span>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 px-6 py-4 flex justify-end gap-2 bg-zinc-950" id="spec-modal-footer">
              <button 
                onClick={() => setSelectedService(null)}
                className="border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400 hover:text-white font-bold uppercase text-[10px] py-2 px-4 cursor-pointer"
                id="close-spec-modal"
              >
                CLOSE SPEC
              </button>
              <a 
                href="#contact"
                className="bg-industrial-accent hover:bg-red-700 text-white font-bold uppercase text-[10px] py-2 px-4 inline-block cursor-pointer"
                id="spec-inquire"
              >
                INQUIRE NOW
              </a>
            </div>

          </div>
        </div>
      )}

      {/* TECH PLAN SUBSCRIPTION MODAL */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" id="plan-sub-modal" role="dialog" aria-modal="true" aria-label={`Subscribe to ${selectedPlan.name}`}>
          <div className="bg-industrial-card border border-zinc-800 max-w-lg w-full font-mono text-xs text-zinc-300 shadow-2xl" id="sub-modal-container">
            
            <div className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center bg-zinc-950" id="sub-modal-header">
              <div>
                <span className="text-[10px] text-industrial-accent">// INFRASTRUCTURE SUBSCRIPTION</span>
                <h4 className="text-base font-bold text-white uppercase tracking-tight">{selectedPlan.name}</h4>
              </div>
              <button 
                onClick={() => setSelectedPlan(null)}
                className="border border-zinc-800 p-2 text-zinc-500 hover:text-white hover:bg-zinc-900 transition cursor-pointer"
                title="Close subscription modal"
                id="close-sub-modal-btn"
                aria-label="Close subscription modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6" id="sub-modal-body">
              <div className="space-y-2" id="sub-modal-description">
                <span className="text-zinc-500 block uppercase font-bold">SERVICE DESCRIPTION</span>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  {selectedPlan.description}
                </p>
              </div>

              <div className="flex items-center gap-3 border border-zinc-800 p-3 bg-zinc-950" id="sub-modal-billing">
                <span className="text-zinc-500 uppercase text-[9px] tracking-wider font-bold">BILLING CYCLE:</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setSubscriptionBilling('monthly')}
                    className={`px-3 py-1.5 text-[9px] uppercase font-bold tracking-wider border transition-colors cursor-pointer ${
                      subscriptionBilling === 'monthly'
                        ? 'bg-industrial-accent border-industrial-accent text-white'
                        : 'border-zinc-800 text-zinc-400'
                    }`}
                  >
                    MONTHLY
                  </button>
                  <button
                    onClick={() => setSubscriptionBilling('annual')}
                    className={`px-3 py-1.5 text-[9px] uppercase font-bold tracking-wider border transition-colors cursor-pointer ${
                      subscriptionBilling === 'annual'
                        ? 'bg-industrial-accent border-industrial-accent text-white'
                        : 'border-zinc-800 text-zinc-400'
                    }`}
                  >
                    ANNUAL <span className="text-emerald-400">(-17%)</span>
                  </button>
                </div>
              </div>

              <div className="text-center border border-zinc-800 bg-zinc-950 p-6" id="sub-modal-price">
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest block">SUBSCRIPTION COST</span>
                <span className="text-5xl font-display font-bold text-white">
                  ${(subscriptionBilling === 'annual' && selectedPlan.priceLabel === '/month' ? Math.round(selectedPlan.price * 10) : selectedPlan.price).toLocaleString()}
                </span>
                <span className="text-zinc-400 text-sm ml-1 font-mono">
                  {subscriptionBilling === 'annual' && selectedPlan.priceLabel === '/month' ? '/year' : selectedPlan.priceLabel}
                </span>
              </div>

              <div className="space-y-2" id="sub-modal-features">
                <span className="text-zinc-500 block uppercase font-bold text-[9px] tracking-wider">PLAN CAPABILITIES</span>
                <ul className="grid grid-cols-1 gap-1.5">
                  {selectedPlan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-zinc-400">
                      <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-zinc-800 px-6 py-4 flex justify-end gap-2 bg-zinc-950" id="sub-modal-footer">
              <button 
                onClick={() => setSelectedPlan(null)}
                className="border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400 hover:text-white font-bold uppercase text-[10px] py-2 px-4 cursor-pointer"
                id="close-sub-modal"
              >
                CANCEL
              </button>
              <button 
                onClick={handleSubscribeFromModal}
                className="bg-industrial-accent hover:bg-red-700 text-white font-bold uppercase text-[10px] py-2 px-4 cursor-pointer flex items-center gap-2"
                id="sub-confirm-btn"
              >
                <Check className="w-3.5 h-3.5" />
                CONFIRM SUBSCRIPTION
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 border border-zinc-800 bg-industrial-card hover:bg-industrial-accent hover:border-industrial-accent p-3 text-zinc-400 hover:text-white transition-all duration-300 shadow-xl cursor-pointer"
          id="back-to-top-btn"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}