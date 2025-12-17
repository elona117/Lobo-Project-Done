import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Database, Layout, Megaphone, GraduationCap, ShoppingBag, Globe2, Shield, Quote, Users, Zap, TrendingUp } from 'lucide-react';
import Button from '../components/Button';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white selection:bg-lobo-accent selection:text-white">
      
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-slate-50">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.6]"></div>
          <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-gradient-to-b from-amber-200/20 to-transparent rounded-full blur-[60px] lg:blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-gradient-to-t from-blue-200/20 to-transparent rounded-full blur-[50px] lg:blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="lg:w-1/2 space-y-6 lg:space-y-8 fade-in-up text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/60 shadow-sm text-slate-600 text-[10px] lg:text-xs font-bold uppercase tracking-widest hover:border-lobo-accent/50 transition-colors cursor-default mx-auto lg:mx-0">
                <span className="w-2 h-2 rounded-full bg-lobo-accent animate-pulse"></span>
                Innovation for Development
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-lobo-navy tracking-tight leading-[1.1]">
                Leveraging <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-lobo-accent to-amber-600">
                  Opportunities
                  <svg className="absolute w-full h-2 lg:h-3 -bottom-1 left-0 text-amber-200/50 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                     <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span> <br />
                Beyond Oceans
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-slate-600 max-w-xl leading-relaxed font-light mx-auto lg:mx-0">
                We bridge the gap between technology and sustainable development. Lobo Innovation Hive delivers strategic consulting and digital solutions that scale impact across Africa.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" icon={<ArrowRight size={18} />} className="w-full sm:w-auto text-lg px-8 py-4 shadow-xl shadow-amber-500/20">
                    Request Discovery Call
                  </Button>
                </Link>
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button variant="white" className="w-full sm:w-auto text-lg px-8 py-4">
                    View Our Work
                  </Button>
                </Link>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row items-center gap-4 text-sm text-slate-500 font-medium justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                       <img src={`https://picsum.photos/100/100?random=${i+50}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>Trusted by 50+ partners worldwide</div>
              </div>
            </div>

            <div className="lg:w-1/2 relative mt-8 lg:mt-0 lg:h-[650px] flex items-center justify-center fade-in-up w-full" style={{animationDelay: '0.2s'}}>
              <div className="relative w-full max-w-md lg:max-w-xl z-10 perspective-1000 px-4 lg:px-0">
                 {/* Main Image */}
                <div className="relative rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-900/10 border-4 lg:border-8 border-white bg-white transform rotate-1 hover:rotate-0 transition-all duration-700 ease-out">
                  <img 
                    src="https://picsum.photos/800/1000?grayscale&blur=1" 
                    alt="Digital Transformation" 
                    className="w-full h-auto object-cover scale-105 hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-lobo-navy/80 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8 text-white">
                    <p className="font-bold text-lg mb-1">Sustainable Growth</p>
                    <div className="h-1 w-12 bg-lobo-accent rounded-full"></div>
                  </div>
                </div>

                {/* Floating Elements - Hidden on very small screens if needed, or scaled */}
                <div className="hidden sm:block absolute top-10 lg:top-20 -right-2 lg:-right-12 bg-white/90 backdrop-blur-md p-4 lg:p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 animate-float">
                   <div className="flex items-center gap-3 mb-3">
                     <div className="p-2 lg:p-2.5 bg-blue-50 text-blue-600 rounded-xl"><Globe2 size={18} className="lg:w-5 lg:h-5" /></div>
                     <span className="font-bold text-slate-800 text-xs lg:text-sm">Global Reach</span>
                   </div>
                   <div className="space-y-2">
                     <div className="h-1.5 w-24 lg:w-32 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 w-3/4 rounded-full"></div>
                     </div>
                     <div className="h-1.5 w-16 lg:w-24 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-300 w-1/2 rounded-full"></div>
                     </div>
                   </div>
                </div>

                <div className="hidden sm:flex absolute bottom-10 lg:bottom-20 -left-2 lg:-left-12 bg-white/90 backdrop-blur-md p-4 lg:p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 animate-float-delayed items-center gap-4">
                  <div className="relative">
                    <svg className="w-12 h-12 lg:w-16 lg:h-16 transform -rotate-90">
                      <circle cx="50%" cy="50%" r="45%" stroke="#e2e8f0" strokeWidth="6" fill="none" />
                      <circle cx="50%" cy="50%" r="45%" stroke="#f59e0b" strokeWidth="6" fill="none" strokeDasharray="175.9" strokeDashoffset="44" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-lobo-navy text-xs lg:text-sm">75%</div>
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-extrabold text-slate-900 leading-none">High</p>
                    <p className="text-[10px] lg:text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Impact Score</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Strip - Infinite scroll feel */}
      <section className="py-8 lg:py-12 bg-white border-y border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6">
          <p className="text-center text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 lg:mb-8">Trusted by Global Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
             {/* Placeholder Logos as abstract shapes for "World Class" feel */}
             <div className="flex items-center gap-2 font-bold text-base lg:text-xl text-slate-800"><div className="w-6 h-6 lg:w-8 lg:h-8 bg-slate-800 rounded-full"></div> Partner</div>
             <div className="flex items-center gap-2 font-bold text-base lg:text-xl text-slate-800"><div className="w-6 h-6 lg:w-8 lg:h-8 bg-slate-800 rounded-tr-xl"></div> Foundation</div>
             <div className="flex items-center gap-2 font-bold text-base lg:text-xl text-slate-800"><div className="w-6 h-6 lg:w-8 lg:h-8 border-4 border-slate-800 rounded-md"></div> Global</div>
             <div className="flex items-center gap-2 font-bold text-base lg:text-xl text-slate-800"><div className="w-6 h-6 lg:w-8 lg:h-8 bg-slate-800 rotate-45"></div> Alliance</div>
             <div className="flex items-center gap-2 font-bold text-base lg:text-xl text-slate-800"><div className="w-6 h-6 lg:w-8 lg:h-8 bg-slate-800 rounded-lg"></div> Impact</div>
          </div>
        </div>
      </section>

      {/* Intro Statement & Stats */}
      <section className="py-20 lg:py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="lg:w-1/2 text-center lg:text-left">
              <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-4 block">Who We Are</span>
              <h2 className="text-3xl lg:text-5xl font-bold text-lobo-navy mb-6 lg:mb-8 tracking-tight leading-tight">
                More than consultants. <br />
                We are <span className="text-transparent bg-clip-text bg-gradient-to-r from-lobo-accent to-orange-600">impact accelerators.</span>
              </h2>
              <p className="text-base lg:text-lg text-slate-600 leading-relaxed font-light mb-8">
                Lobo Innovation Hive combines deep local understanding with world-class technical expertise. From modernizing IT infrastructure to designing winning donor proposals, we provide the practical tools organizations need to thrive in a digital-first world.
              </p>
              <Link to="/about">
                <Button variant="outline" className="px-8" icon={<ArrowRight size={18} />}>Read Our Story</Button>
              </Link>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                <div className="bg-slate-50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-slate-100 text-center hover:shadow-xl transition-shadow duration-300 group">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center text-lobo-navy mb-3 lg:mb-4 group-hover:scale-110 transition-transform"><CheckCircle2 size={20} className="lg:w-6 lg:h-6"/></div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-lobo-navy mb-2 tracking-tight group-hover:text-lobo-accent transition-colors">50+</div>
                  <div className="text-[10px] lg:text-sm text-slate-500 font-bold uppercase tracking-wider">Projects Delivered</div>
                </div>
                <div className="bg-amber-50/50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-amber-100 text-center hover:shadow-xl hover:shadow-amber-100/50 transition-shadow duration-300 group">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-500 mb-3 lg:mb-4 group-hover:scale-110 transition-transform"><Globe2 size={20} className="lg:w-6 lg:h-6"/></div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-amber-600 mb-2 tracking-tight">12</div>
                  <div className="text-[10px] lg:text-sm text-amber-800/60 font-bold uppercase tracking-wider">Countries Reached</div>
                </div>
                <div className="bg-blue-50/50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-blue-100 text-center hover:shadow-xl hover:shadow-blue-100/50 transition-shadow duration-300 group">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 mb-3 lg:mb-4 group-hover:scale-110 transition-transform"><TrendingUp size={20} className="lg:w-6 lg:h-6"/></div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-blue-600 mb-2 tracking-tight">$5M+</div>
                  <div className="text-[10px] lg:text-sm text-blue-800/60 font-bold uppercase tracking-wider">Funding Unlocked</div>
                </div>
                <div className="bg-slate-50 p-6 lg:p-8 rounded-2xl lg:rounded-3xl border border-slate-100 text-center hover:shadow-xl transition-shadow duration-300 group">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center text-lobo-navy mb-3 lg:mb-4 group-hover:scale-110 transition-transform"><Users size={20} className="lg:w-6 lg:h-6"/></div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-lobo-navy mb-2 tracking-tight group-hover:text-lobo-accent transition-colors">100%</div>
                  <div className="text-[10px] lg:text-sm text-slate-500 font-bold uppercase tracking-wider">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid - Bento Style */}
      <section className="py-20 lg:py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 lg:mb-16 gap-6">
            <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
              <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Our Expertise</span>
              <h2 className="text-3xl lg:text-5xl font-bold text-lobo-navy tracking-tight">Comprehensive Digital Solutions</h2>
            </div>
            <Link to="/services" className="hidden md:block">
              <Button variant="ghost" className="group" icon={<ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}>
                Explore All Services
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Service Card Component */}
            {[
              { 
                icon: <Database size={28} />, 
                color: 'text-blue-600', 
                bg: 'bg-blue-50', 
                title: 'IT Consulting & Tech', 
                desc: 'Secure, scalable digital systems that transform operations.',
                link: '/services#it-consulting'
              },
              { 
                icon: <Layout size={28} />, 
                color: 'text-emerald-600', 
                bg: 'bg-emerald-50', 
                title: 'Development Consulting', 
                desc: 'Proposal development, project design, and M&E frameworks.',
                link: '/services#dev-consulting'
              },
              { 
                icon: <Megaphone size={28} />, 
                color: 'text-violet-600', 
                bg: 'bg-violet-50', 
                title: 'Communication & Branding', 
                desc: 'Strategic messaging and digital content that amplifies visibility.',
                link: '/services#communication'
              },
              { 
                icon: <GraduationCap size={28} />, 
                color: 'text-orange-600', 
                bg: 'bg-orange-50', 
                title: 'Training & Capacity', 
                desc: 'Practical workshops strengthening teams and leadership.',
                link: '/services#training'
              },
              { 
                icon: <ShoppingBag size={28} />, 
                color: 'text-rose-600', 
                bg: 'bg-rose-50', 
                title: 'Procurement Support', 
                desc: 'Transparent processes that reduce risk and improve efficiency.',
                link: '/services#procurement'
              },
            ].map((service, i) => (
              <Link to={service.link} key={i} className="bg-white p-8 lg:p-10 rounded-[2rem] shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 border border-slate-100 group hover:-translate-y-2 block h-full relative overflow-hidden">
                
                {/* Animated Watermark Icon */}
                <div className="absolute -right-6 -top-6 text-slate-900/5 opacity-0 group-hover:opacity-100 transition-all duration-700 transform scale-50 group-hover:scale-100 rotate-12 pointer-events-none">
                  {React.isValidElement(service.icon) && React.cloneElement(service.icon as React.ReactElement<any>, { size: 180, strokeWidth: 0.5 })}
                </div>

                <div className={`w-14 h-14 lg:w-16 lg:h-16 ${service.bg} rounded-2xl flex items-center justify-center ${service.color} mb-6 lg:mb-8 group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                  {service.icon}
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-lobo-navy mb-3 lg:mb-4 group-hover:text-lobo-accent transition-colors relative z-10">{service.title}</h3>
                <p className="text-slate-600 text-sm lg:text-base leading-relaxed mb-6 lg:mb-8 relative z-10">
                  {service.desc}
                </p>
                <div className="absolute bottom-8 left-8 lg:bottom-10 lg:left-10 inline-flex items-center gap-2 text-sm font-bold text-lobo-navy group-hover:gap-3 transition-all z-10">
                  Learn more <ArrowRight size={16} />
                </div>
                {/* Decorative blob on hover */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-slate-50 rounded-full blur-3xl group-hover:bg-lobo-accent/10 transition-colors duration-500"></div>
              </Link>
            ))}
            
            {/* CTA Card */}
            <div className="bg-lobo-navy p-8 lg:p-10 rounded-[2rem] shadow-xl flex flex-col justify-between items-start text-white relative overflow-hidden group h-full min-h-[300px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-lobo-accent/20 rounded-full blur-[80px] group-hover:bg-lobo-accent/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full blur-[60px]"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white mb-6 lg:mb-8 border border-white/10">
                  <Zap size={28} />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4">Custom Solutions</h3>
                <p className="text-slate-300 text-sm lg:text-base mb-6 lg:mb-8 leading-relaxed">
                  Don't see exactly what you need? We build bespoke strategies for unique challenges.
                </p>
              </div>
              <Link to="/contact" className="w-full relative z-10">
                <Button variant="primary" className="w-full justify-between bg-white text-lobo-navy hover:bg-slate-100 border-none">
                  Contact Us <ArrowRight size={18} />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-8 md:hidden text-center">
             <Link to="/services">
              <Button variant="ghost" className="w-full justify-center" icon={<ArrowRight size={20} />}>
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-20">
              <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Case Studies</span>
              <h2 className="text-3xl lg:text-5xl font-bold text-lobo-navy tracking-tight">Transforming Ideas into Impact</h2>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
             {[
               { title: "Digital Health Platform", cat: "Healthcare", desc: "Connecting 50 rural clinics with real-time data." },
               { title: "Agri-Tech Supply Chain", cat: "Agriculture", desc: "Transparent pricing for 500+ farmers." },
               { title: "Edu-Brand Relaunch", cat: "Education", desc: "Boosting donor engagement by 200%." }
             ].map((item, i) => (
               <Link to="/projects" key={i} className="group cursor-pointer block">
                 <div className="rounded-[2rem] overflow-hidden mb-6 lg:mb-8 relative aspect-[4/3] bg-slate-100 shadow-md group-hover:shadow-2xl transition-all duration-500">
                   <img 
                    src={`https://picsum.photos/600/400?random=${i+10}`} 
                    alt="Project" 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-lobo-navy/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                   <div className="absolute top-4 right-4 lg:top-6 lg:right-6">
                     <span className="inline-block px-3 py-1 lg:px-4 lg:py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] lg:text-xs font-bold uppercase tracking-wider border border-white/20">
                       {item.cat}
                     </span>
                   </div>
                 </div>
                 <h3 className="text-xl lg:text-2xl font-bold text-lobo-navy group-hover:text-lobo-accent transition-colors mb-2 lg:mb-3">{item.title}</h3>
                 <p className="text-slate-500 text-sm lg:text-base line-clamp-2 leading-relaxed">{item.desc}</p>
                 <div className="mt-3 lg:mt-4 flex items-center text-sm font-bold text-lobo-navy opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                   View Case Study <ArrowRight size={16} className="ml-2" />
                 </div>
               </Link>
             ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-lobo-navy text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-lobo-accent/10 rounded-full blur-[80px] lg:blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-blue-500/10 rounded-full blur-[60px] lg:blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Our Value</span>
              <h2 className="text-3xl lg:text-6xl font-bold mb-6 lg:mb-8 tracking-tight">Why Partner with Lobo?</h2>
              <p className="text-slate-300 mb-8 lg:mb-12 text-base lg:text-lg leading-relaxed font-light">
                We understand the unique challenges of operating in emerging markets. Our approach combines global best practices with deep local insights to ensure solutions are not just innovative, but sustainable and culturally relevant.
              </p>
              
              <div className="space-y-6 lg:space-y-8">
                <div className="flex gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-lobo-accent/20 group-hover:border-lobo-accent/50 transition-all duration-300">
                    <Shield className="text-lobo-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg lg:text-xl mb-1 lg:mb-2">Transparency First</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Clear processes, ethical standards, and open communication at every step of the journey.</p>
                  </div>
                </div>
                <div className="flex gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-lobo-accent/20 group-hover:border-lobo-accent/50 transition-all duration-300">
                    <Globe2 className="text-lobo-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg lg:text-xl mb-1 lg:mb-2">Local Understanding</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Deep roots in the communities we serve ensuring relevance and long-term adoption.</p>
                  </div>
                </div>
                <div className="flex gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-lobo-accent/20 group-hover:border-lobo-accent/50 transition-all duration-300">
                    <CheckCircle2 className="text-lobo-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg lg:text-xl mb-1 lg:mb-2">Measurable Outcomes</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Data-driven strategies that prove impact and ROI, ensuring every dollar counts.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block perspective-1000">
               <div className="relative z-10 grid grid-cols-2 gap-6 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-700 ease-out">
                 <img src="https://picsum.photos/400/500?random=10" className="rounded-2xl w-full h-80 object-cover mt-12 shadow-2xl border border-white/10" alt="Office culture" />
                 <img src="https://picsum.photos/400/500?random=11" className="rounded-2xl w-full h-80 object-cover shadow-2xl border border-white/10" alt="Field work" />
              </div>
              {/* Decorative elements behind images */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-lobo-accent/5 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-20">
            <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Testimonials</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-lobo-navy tracking-tight">What Our Partners Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { text: "Lobo didn't just build an app; they understood our field constraints and built a solution that our nurses actually love using.", author: "Sarah O.", role: "Program Director", company: "HealthReach NGO" },
              { text: "The strategic clarity they brought to our proposal development was instrumental in securing our largest grant to date.", author: "Michael K.", role: "Executive Director", company: "EduFuture" },
              { text: "Professional, transparent, and incredibly skilled. They are the partners you want when the stakes are high.", author: "Amani J.", role: "Operations Lead", company: "AgriCoop" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 lg:p-10 rounded-[2rem] shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="absolute -top-6 right-8 w-12 h-12 bg-lobo-accent text-white rounded-full flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform">
                   <Quote size={20} fill="currentColor" />
                </div>
                <p className="text-slate-600 mb-6 lg:mb-8 leading-relaxed text-base lg:text-lg font-medium relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-base lg:text-lg border-2 border-white shadow-sm">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-lobo-navy text-sm lg:text-base">{testimonial.author}</div>
                    <div className="text-[10px] lg:text-xs text-slate-400 font-bold uppercase tracking-wider">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-white text-center">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-lobo-navy rounded-[2rem] lg:rounded-[3rem] p-8 md:p-12 lg:p-24 shadow-2xl text-white relative overflow-hidden text-left flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
             <div className="absolute top-0 right-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-gradient-to-b from-lobo-accent/20 to-transparent rounded-full blur-[60px] lg:blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
             
             <div className="relative z-10 max-w-2xl text-center lg:text-left">
               <h2 className="text-3xl lg:text-6xl font-bold mb-4 lg:mb-6 tracking-tight">Ready to scale your impact?</h2>
               <p className="text-slate-300 text-base lg:text-xl font-light">Let's discuss how our digital solutions and strategic consulting can help you achieve your goals.</p>
             </div>
             
             <div className="relative z-10 shrink-0 w-full lg:w-auto">
               <Link to="/contact">
                 <button className="w-full lg:w-auto bg-gradient-to-r from-lobo-accent to-lobo-gold text-white px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-bold text-base lg:text-lg hover:shadow-lg hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 shadow-md">
                   Book a Discovery Call
                 </button>
               </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;