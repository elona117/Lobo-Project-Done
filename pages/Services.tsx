import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Database, Layout, Megaphone, GraduationCap, ShoppingBag, CheckCircle2, ChevronDown, ChevronUp, Layers, Zap, Target } from 'lucide-react';
import Button from '../components/Button';
import { Service } from '../types';

const Services: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const services: Service[] = [
    {
      id: 'it-consulting',
      title: 'IT Consulting & Tech Solutions',
      description: 'We design and deploy secure, scalable digital systems that transform how organizations operate.',
      detailedDescription: 'In a rapidly digitizing world, your technology infrastructure is the backbone of your impact. We provide end-to-end technology consulting, from assessing your current legacy systems to architecting cloud-native solutions that grow with you. Our focus is on security, usability, and appropriateness for the local context.',
      icon: 'database',
      deliverables: ['System Architecture Design', 'Custom Software Development', 'Cloud Migration & DevOps', 'Cybersecurity Audits', 'API Integration'],
      benefits: ['Streamlined Operations', 'Enhanced Data Security', 'Scalable Infrastructure']
    },
    {
      id: 'dev-consulting',
      title: 'Development Consulting',
      description: 'We support NGOs and partners with proposal development, project design, and monitoring frameworks.',
      detailedDescription: 'Achieving sustainable development goals requires rigorous planning and evidence-based strategies. We partner with NGOs and social enterprises to design robust projects, develop compelling funding proposals, and create monitoring frameworks that satisfy international donor requirements.',
      icon: 'layout',
      deliverables: ['Theory of Change Development', 'M&E Framework Design', 'Donor Proposal Writing', 'Impact Assessment Reports', 'Strategic Planning'],
      benefits: ['Higher Funding Success Rates', 'Clearer Impact Measurement', 'Strategic Alignment']
    },
    {
      id: 'communication',
      title: 'Communication & Branding',
      description: 'We craft strategic messaging, brand identities, and digital content that amplify organizational visibility.',
      detailedDescription: 'Visibility is key to advocacy and fundraising. We help organizations tell their stories effectively. From visual identity design to comprehensive digital marketing campaigns, we ensure your message resonates with stakeholders, beneficiaries, and donors alike.',
      icon: 'megaphone',
      deliverables: ['Brand Identity Kits (Logo, Guidelines)', 'Social Media Strategy', 'Campaign Design', 'Visual Storytelling & Video', 'Annual Report Design'],
      benefits: ['Increased Brand Recognition', 'Consistent Messaging', 'Engaged Audience']
    },
    {
      id: 'training',
      title: 'Training & Capacity Building',
      description: 'We deliver practical workshops and custom programs that strengthen teams and leadership across sectors.',
      detailedDescription: 'Technology is only as good as the people who use it. We focus heavily on human capital development. Our training programs are hands-on, interactive, and tailored to the specific needs of your staff, ensuring that new skills are immediately applicable to their daily work.',
      icon: 'graduation',
      deliverables: ['Custom Curriculum Design', 'Leadership Development Workshops', 'Technical Skills Training', 'Staff Onboarding Programs', 'Change Management Coaching'],
      benefits: ['Empowered Workforce', 'Reduced Knowledge Gaps', 'Higher Retention']
    },
    {
      id: 'procurement',
      title: 'Procurement Support',
      description: 'We guide organizations through transparent and compliant procurement processes that reduce risk and improve efficiency.',
      detailedDescription: 'Procurement is often a bottleneck for development projects. We streamline supply chains, ensure compliance with donor regulations, and implement transparent sourcing processes that prevent fraud and maximize value for money.',
      icon: 'shopping',
      deliverables: ['Vendor Sourcing & Vetting', 'Tender Management Support', 'Supply Chain Advisory', 'Procurement Policy Development', 'Contract Negotiation'],
      benefits: ['Risk Mitigation', 'Cost Efficiency', 'Regulatory Compliance']
    }
  ];

  // Scroll Spy to update active section
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      // Focus area: Offset from top to account for sticky headers. 
      // -30% top ignores the top part (headers), -40% bottom ignores the bottom part.
      // This creates a "sensing zone" in the middle-upper part of the screen.
      rootMargin: '-30% 0px -40% 0px', 
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    services.forEach((service) => {
      const element = document.getElementById(service.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setActiveSection(id);
      setExpandedServices(prev => ({ ...prev, [id]: true }));
    }
  }, [location.hash]);

  // Auto-center active menu item
  useEffect(() => {
    if (activeSection && scrollContainerRef.current) {
      const activeButton = document.getElementById(`nav-link-${activeSection}`);
      if (activeButton) {
        const container = scrollContainerRef.current;
        const scrollLeft = activeButton.offsetLeft - (container.clientWidth / 2) + (activeButton.clientWidth / 2);
        container.scrollTo({
          left: scrollLeft,
          behavior: 'smooth'
        });
      }
    }
  }, [activeSection]);

  const toggleService = (id: string) => {
    setExpandedServices(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const scrollToService = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setExpandedServices(prev => ({ ...prev, [id]: true }));
    
    const element = document.getElementById(id);
    if (element) {
      const isMobile = window.innerWidth < 1024;
      // Offset calculation: Navbar Height + Sticky Menu Height + Breathing Room
      // Mobile: ~80px + ~60px + ~30px = 170px
      // Desktop: ~100px + ~70px + ~30px = 200px
      const offset = isMobile ? 170 : 200; 
      
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update URL without jumping
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const getIcon = (name: string) => {
    switch(name) {
      case 'database': return <Database size={32} />;
      case 'layout': return <Layout size={32} />;
      case 'megaphone': return <Megaphone size={32} />;
      case 'graduation': return <GraduationCap size={32} />;
      case 'shopping': return <ShoppingBag size={32} />;
      default: return <Database size={32} />;
    }
  };

  const getShortTitle = (title: string) => {
    if (title.includes('IT Consulting')) return 'IT Consulting';
    if (title.includes('Development')) return 'Dev Consulting';
    if (title.includes('Communication')) return 'Branding';
    if (title.includes('Training')) return 'Training';
    if (title.includes('Procurement')) return 'Procurement';
    return title;
  };

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-slate-50 min-h-screen">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-20 fade-in-up">
          <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">What We Do</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-lobo-navy mb-4 lg:mb-6 tracking-tight">Our Expertise</h1>
          <p className="text-lg lg:text-xl text-slate-600 font-light leading-relaxed px-4">
            A comprehensive suite of digital, strategic, and operational services designed to help you scale your impact.
          </p>
        </div>

        {/* Floating Sticky Menu - Refined for Mobile & Accessibility */}
        <div className="sticky top-[80px] lg:top-[100px] z-30 mb-10 lg:mb-20 flex justify-center pointer-events-none px-0 lg:px-4">
          <nav 
            aria-label="Services Navigation"
            className="pointer-events-auto bg-white/90 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/50 rounded-full p-1.5 max-w-full transition-all duration-300 relative group"
          >
             <div 
                 ref={scrollContainerRef}
                 className="flex overflow-x-auto gap-1 no-scrollbar snap-x snap-mandatory items-center max-w-[calc(100vw-2rem)] lg:max-w-4xl px-1 py-0.5"
                 role="tablist"
                 aria-orientation="horizontal"
               >
                {services.map((service) => {
                  const isActive = activeSection === service.id;
                  return (
                    <a 
                      key={service.id}
                      id={`nav-link-${service.id}`}
                      href={`#${service.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={service.id}
                      className={`
                        flex-shrink-0 snap-center px-4 lg:px-5 py-2 lg:py-2.5 rounded-full text-xs lg:text-sm font-bold 
                        transition-all duration-300 whitespace-nowrap outline-none 
                        focus-visible:ring-2 focus-visible:ring-lobo-accent focus-visible:ring-offset-2
                        select-none cursor-pointer
                        ${isActive 
                          ? 'bg-lobo-navy text-white shadow-md shadow-lobo-navy/20 scale-100' 
                          : 'text-slate-500 hover:bg-slate-100 hover:text-lobo-navy scale-95 hover:scale-100'
                        }
                      `}
                      onClick={(e) => scrollToService(e, service.id)}
                    >
                      {getShortTitle(service.title)}
                    </a>
                  );
                })}
              </div>
          </nav>
        </div>

        <div className="space-y-10 lg:space-y-16">
          {services.map((service, index) => {
            const isExpanded = expandedServices[service.id];
            
            return (
              <div 
                key={service.id} 
                id={service.id} 
                className={`
                  group relative bg-white rounded-[2rem] lg:rounded-[2.5rem] p-6 md:p-10 lg:p-12 
                  shadow-sm border border-slate-100 
                  hover:shadow-2xl hover:scale-[1.005] hover:border-lobo-accent/20
                  transition-all duration-500 ease-out
                  flex flex-col lg:flex-row gap-8 lg:gap-20 items-start scroll-mt-40
                  overflow-hidden
                  ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}
                `}
              >
                
                {/* Content */}
                <div className="lg:w-1/2 relative z-10">
                   {/* Decorative Number - Hidden on mobile for space */}
                   <span className="hidden lg:block absolute -top-6 -left-0 text-[100px] font-extrabold text-slate-50 -z-10 leading-none select-none group-hover:text-slate-100 transition-colors duration-500">0{index + 1}</span>

                   {/* Animated Watermark Icon */}
                   <div className="absolute -right-12 -top-12 lg:-right-24 lg:-top-24 opacity-0 group-hover:opacity-[0.03] transition-all duration-1000 transform scale-75 group-hover:scale-110 group-hover:rotate-12 pointer-events-none -z-10 text-lobo-navy">
                      {React.isValidElement(getIcon(service.icon)) && React.cloneElement(getIcon(service.icon) as React.ReactElement<any>, { size: 400, strokeWidth: 0.5 })}
                   </div>

                  <div className="inline-flex p-3 lg:p-4 bg-slate-50 rounded-2xl shadow-sm border border-slate-100 text-lobo-accent mb-6 lg:mb-8 group-hover:bg-lobo-accent group-hover:text-white group-hover:scale-110 transition-all duration-500 relative z-20">
                    {getIcon(service.icon)}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-extrabold text-lobo-navy mb-4 lg:mb-6 tracking-tight leading-tight relative z-20">{service.title}</h2>
                  
                  {/* Short Description */}
                  <p className="text-lg lg:text-xl text-slate-600 mb-6 lg:mb-8 leading-relaxed font-light relative z-20">
                    {service.description}
                  </p>

                  {/* Expandable Details */}
                  <div className={`transition-all duration-700 ease-in-out overflow-hidden relative z-20 ${isExpanded ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="prose prose-lg text-slate-600 mb-8 leading-relaxed border-l-4 border-lobo-accent pl-4 lg:pl-6 text-sm lg:text-base">
                      <p>{service.detailedDescription}</p>
                    </div>
                    
                    <div className="bg-slate-50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-slate-100 shadow-inner mb-8">
                      <h4 className="text-xs font-bold text-lobo-navy uppercase tracking-widest mb-4 lg:mb-6 flex items-center gap-2">
                        <Layers size={16} /> Deliverables
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 lg:gap-y-4 lg:gap-x-8">
                        {service.deliverables.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 text-sm text-slate-700 font-medium group/item">
                            <span className="w-1.5 h-1.5 rounded-full bg-lobo-accent mt-2 shrink-0 group-hover/item:scale-150 transition-transform"></span>
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Client Benefits</h4>
                      <div className="flex flex-wrap gap-2 lg:gap-3">
                        {service.benefits?.map((benefit, i) => (
                          <span key={i} className="px-3 py-1.5 lg:px-4 lg:py-2 bg-white text-slate-700 text-xs lg:text-sm font-semibold rounded-lg border border-slate-200 shadow-sm">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => toggleService(service.id)}
                    className="group/btn flex items-center gap-2 text-lobo-accent font-bold uppercase tracking-wider text-xs lg:text-sm hover:text-amber-600 transition-colors mt-2 focus:outline-none relative z-20"
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? (
                      <>View Less <ChevronUp size={16} className="group-hover/btn:-translate-y-1 transition-transform" /></>
                    ) : (
                      <>View Full Details <ChevronDown size={16} className="group-hover/btn:translate-y-1 transition-transform" /></>
                    )}
                  </button>
                </div>

                {/* Visual/CTA */}
                <div className="lg:w-1/2 w-full mt-4 lg:mt-0">
                   <div className="rounded-[2rem] overflow-hidden shadow-lg h-[250px] md:h-[350px] lg:h-[500px] w-full relative group/image mb-6 lg:mb-8 border-4 border-slate-50 group-hover:shadow-2xl transition-all duration-500">
                     <img 
                      src={`https://picsum.photos/800/800?random=${index + 20}&grayscale`} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-lobo-navy/90 via-lobo-navy/20 to-transparent opacity-80 transition-opacity duration-500"></div>
                     
                     {/* Overlay Content */}
                     <div className="absolute bottom-0 left-0 w-full p-6 lg:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="w-8 h-1 lg:w-10 bg-lobo-accent mb-2 lg:mb-3"></div>
                        <p className="text-white text-base lg:text-lg font-medium max-w-sm">Elevate your operations with our expert {service.title.split(' ')[0]} solutions.</p>
                     </div>
                   </div>

                   <div className="bg-lobo-navy text-white p-6 lg:p-6 rounded-2xl lg:rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 lg:gap-6 shadow-lg relative overflow-hidden group/cta">
                      <div className="relative z-10 text-center sm:text-left">
                        <h3 className="text-base font-bold mb-1">Start a Project</h3>
                        <p className="text-slate-400 text-xs">Tailored to your needs.</p>
                      </div>
                      <Link to="/contact" className="w-full sm:w-auto relative z-10">
                        <Button variant="primary" className="w-full whitespace-nowrap px-6 py-2.5 text-sm">Get Quote</Button>
                      </Link>
                      {/* Abstract bg */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover/cta:bg-white/10 transition-colors"></div>
                   </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-20 lg:mt-40 text-center border-t border-slate-200 pt-16 lg:pt-24 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-50 px-4 text-slate-300">
               <Target size={32} lg:size={40} strokeWidth={1} />
             </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-lobo-navy mb-6 lg:mb-8">Not sure what you need?</h2>
            <Link to="/contact">
              <Button variant="outline" className="w-full sm:w-auto text-base lg:text-lg px-8 lg:px-10 py-4 lg:py-5 hover:shadow-xl hover:scale-105 transition-transform">
                Schedule a Free Consultation
              </Button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;