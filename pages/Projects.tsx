import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import Button from '../components/Button';
import { ArrowRight, Quote, Calendar, Briefcase } from 'lucide-react';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'Digital M&E Platform for Rural Health',
      client: 'HealthReach NGO',
      sector: 'Healthcare',
      image: 'https://picsum.photos/800/600?random=1',
      challenge: 'The client was using paper-based forms to track patient outcomes across 50 rural clinics, leading to a 3-month lag in data reporting and significant data loss.',
      approach: 'Lobo designed a mobile-first, offline-capable data collection app integrated with a central cloud dashboard. We conducted on-site training for 100+ field staff.',
      result: 'Reporting time reduced from 3 months to real-time. Data accuracy improved by 40%. The client secured additional funding based on the transparent data visualization provided.',
      quote: {
        text: "Lobo didn't just build an app; they understood our field constraints and built a solution that our nurses actually love using.",
        author: "Sarah O., Program Director"
      }
    },
    {
      id: '2',
      title: 'Agri-Tech Supply Chain Optimization',
      client: 'GreenHarvest Co-op',
      sector: 'Agriculture',
      image: 'https://picsum.photos/800/600?random=2',
      challenge: 'A cooperative of 500 farmers struggled with opaque pricing and delayed payments due to manual procurement processes.',
      approach: 'We implemented a transparent SMS-based procurement system and a digital ledger for payments. We also provided financial literacy training.',
      result: 'Payment processing time cut by 70%. Farmers saw a 15% increase in revenue due to transparent pricing tiers.',
    },
    {
      id: '3',
      title: 'Brand Re-Launch & Digital Strategy',
      client: 'EduFuture Foundation',
      sector: 'Education',
      image: 'https://picsum.photos/800/600?random=3',
      challenge: 'An established education foundation was struggling to attract younger donors due to an outdated brand image.',
      approach: 'We executed a complete rebrand, including a new visual identity, website, and a storytelling-focused social media campaign.',
      result: 'Online donations increased by 200% in the first quarter post-launch. Social media engagement grew by 5x.',
    }
  ];

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24 fade-in-up">
          <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Our Portfolio</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-lobo-navy mb-6 tracking-tight">Proven Results</h1>
          <p className="text-lg lg:text-xl text-slate-600 font-light leading-relaxed">
            See how we've helped organizations tackle complex challenges with innovative, scalable solutions.
          </p>
        </div>

        <div className="space-y-24 lg:space-y-40">
          {projects.map((project, index) => (
            <div key={project.id} className="group">
              <div className={`flex flex-col lg:flex-row gap-10 lg:gap-24 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Side */}
                <div className="lg:w-1/2 w-full lg:sticky lg:top-32">
                   <div className="rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-900/10 h-[300px] md:h-[400px] lg:h-[600px] relative border-4 lg:border-8 border-slate-50 bg-slate-50">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      />
                      <div className="absolute top-4 left-4 lg:top-8 lg:left-8 flex flex-col gap-2">
                        <span className="bg-white/90 backdrop-blur-md text-lobo-navy px-4 py-1.5 lg:px-5 lg:py-2 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-2">
                          <Briefcase size={12} className="text-lobo-accent lg:w-3.5 lg:h-3.5" />
                          {project.sector}
                        </span>
                      </div>
                   </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 flex flex-col justify-center pt-0 lg:pt-4">
                   <div className="mb-4 lg:mb-8 flex items-center gap-3 lg:gap-4">
                      <div className="h-px w-8 lg:w-12 bg-lobo-accent"></div>
                      <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px] lg:text-xs">Client: {project.client}</span>
                   </div>
                   
                   <h2 className="text-3xl lg:text-5xl font-extrabold text-lobo-navy mb-8 lg:mb-12 leading-tight tracking-tight">{project.title}</h2>
                   
                   <div className="space-y-8 lg:space-y-12 relative pl-2 lg:pl-4">
                     {/* Connecting Line */}
                     <div className="absolute left-[17px] lg:left-[19px] top-4 bottom-12 w-[2px] bg-slate-100 -z-10"></div>

                     <div className="flex gap-6 lg:gap-8 group/item">
                       <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center shrink-0 border-2 border-slate-200 text-slate-400 font-bold text-xs lg:text-sm shadow-sm z-10 group-hover/item:border-lobo-accent group-hover/item:text-lobo-accent transition-colors">1</div>
                       <div>
                         <h3 className="font-bold text-lobo-navy text-lg mb-2 lg:mb-3">The Challenge</h3>
                         <p className="text-slate-600 leading-relaxed text-sm lg:text-base">{project.challenge}</p>
                       </div>
                     </div>

                     <div className="flex gap-6 lg:gap-8 group/item">
                       <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center shrink-0 border-2 border-slate-200 text-slate-400 font-bold text-xs lg:text-sm shadow-sm z-10 group-hover/item:border-lobo-accent group-hover/item:text-lobo-accent transition-colors">2</div>
                       <div>
                         <h3 className="font-bold text-lobo-navy text-lg mb-2 lg:mb-3">Our Approach</h3>
                         <p className="text-slate-600 leading-relaxed text-sm lg:text-base">{project.approach}</p>
                       </div>
                     </div>

                     <div className="flex gap-6 lg:gap-8 group/item">
                       <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-lobo-accent flex items-center justify-center shrink-0 border-4 border-white text-white font-bold text-xs lg:text-sm shadow-lg z-10">3</div>
                       <div>
                         <h3 className="font-bold text-lobo-navy text-lg mb-2 lg:mb-3">The Impact</h3>
                         <p className="text-slate-600 leading-relaxed text-sm lg:text-base bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">{project.result}</p>
                       </div>
                     </div>
                   </div>

                   {project.quote && (
                     <div className="mt-8 lg:mt-12 bg-slate-50 p-6 lg:p-10 rounded-[2rem] relative border border-slate-100">
                       <Quote className="absolute top-6 left-6 lg:top-8 lg:left-8 text-amber-200 w-8 h-8 lg:w-12 lg:h-12 opacity-50" fill="currentColor" />
                       <p className="relative z-10 font-medium text-slate-700 text-base lg:text-lg mb-4 lg:mb-6 leading-relaxed italic indent-6 lg:indent-8">"{project.quote.text}"</p>
                       <div className="relative z-10 flex items-center gap-3">
                         <div className="w-6 lg:w-8 h-px bg-lobo-accent"></div>
                         <div className="font-bold text-xs lg:text-sm text-lobo-navy uppercase tracking-wider">{project.quote.author}</div>
                       </div>
                     </div>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 lg:mt-40">
            <div className="bg-lobo-navy rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-gradient-to-b from-lobo-accent/10 to-transparent rounded-full blur-[80px] lg:blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-3xl lg:text-5xl font-bold mb-6 lg:mb-8 tracking-tight">Have a challenge to solve?</h2>
                  <p className="text-slate-300 text-lg lg:text-xl mb-8 lg:mb-12 font-light">
                    We thrive on complex problems. Let's discuss how our expertise can be applied to your specific context.
                  </p>
                  <Link to="/contact">
                    <Button variant="primary" className="w-full sm:w-auto px-8 lg:px-12 py-4 lg:py-5 text-lg">Start a Project</Button>
                  </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;