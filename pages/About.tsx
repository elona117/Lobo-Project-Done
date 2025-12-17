import React from 'react';
import { Target, Lightbulb, Users, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { TeamMember } from '../types';

const About: React.FC = () => {
  const team: TeamMember[] = [
    { id: '1', name: 'Dr. Sarah K.', role: 'Managing Director', bio: '15+ years in international development and digital strategy.', image: 'https://picsum.photos/300/300?random=30' },
    { id: '2', name: 'David M.', role: 'Head of Technology', bio: 'Cloud architect and software engineer specializing in scalable systems.', image: 'https://picsum.photos/300/300?random=31' },
    { id: '3', name: 'Grace L.', role: 'Operations Lead', bio: 'Expert in procurement, compliance, and supply chain optimization.', image: 'https://picsum.photos/300/300?random=32' },
    { id: '4', name: 'James O.', role: 'Creative Director', bio: 'Award-winning designer focused on social impact storytelling.', image: 'https://picsum.photos/300/300?random=33' },
  ];

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-20 bg-white min-h-screen">
      {/* Header */}
      <div className="container mx-auto px-6 mb-16 lg:mb-32">
        <div className="max-w-4xl mx-auto text-center fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-lobo-navy mb-6 lg:mb-10 tracking-tight">About Lobo Hive</h1>
          <p className="text-lg lg:text-3xl text-slate-600 leading-relaxed font-light">
            We are a team of dreamers and doers, united by a mission to build digital solutions and capacity systems that enable sustainable social and economic development.
          </p>
        </div>
      </div>

      {/* Mission/Vision Grid */}
      <section className="bg-slate-50 py-20 lg:py-32 mb-20 lg:mb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {[
              { icon: Target, title: "Our Mission", text: "To build digital solutions and capacity systems that enable sustainable social and economic development across Africa.", color: "text-lobo-accent", bg: "bg-amber-50" },
              { icon: Lightbulb, title: "Our Vision", text: "A future where technology empowers every community to thrive, bridging the digital divide with practical innovation.", color: "text-blue-600", bg: "bg-blue-50" },
              { icon: Heart, title: "Our Values", list: ["Impact-First", "Radical Transparency", "Practical Innovation", "Local Empowerment"], color: "text-emerald-600", bg: "bg-emerald-50" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group border border-slate-100 hover:-translate-y-2">
                <div className={`w-14 h-14 lg:w-16 lg:h-16 ${item.bg} rounded-2xl flex items-center justify-center ${item.color} mb-8 lg:mb-10 group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon size={28} className="lg:w-8 lg:h-8" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-lobo-navy mb-4 lg:mb-6 tracking-tight">{item.title}</h3>
                {item.list ? (
                  <ul className="space-y-3 lg:space-y-4 text-slate-600">
                    {item.list.map((val, j) => (
                       <li key={j} className="flex items-center gap-3 font-medium text-base lg:text-lg"><span className={`w-2 h-2 rounded-full ${item.color.replace('text', 'bg')}`}></span> {val}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-600 leading-relaxed text-base lg:text-lg">{item.text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-6 mb-20 lg:mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 lg:mb-20 gap-6 text-center md:text-left">
          <div className="w-full md:w-auto">
             <span className="text-lobo-accent font-bold uppercase tracking-widest text-xs mb-3 block">Our People</span>
             <h2 className="text-3xl lg:text-5xl font-bold text-lobo-navy tracking-tight">Meet the Experts</h2>
          </div>
          <p className="max-w-md text-slate-600 text-lg leading-relaxed md:text-right w-full md:w-auto">
            A diverse team of technologists, strategists, and development professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {team.map((member) => (
            <div key={member.id} className="group cursor-pointer">
              <div className="rounded-[2rem] overflow-hidden mb-4 lg:mb-6 relative aspect-[4/5] bg-slate-100 shadow-lg">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-lobo-navy/90 via-lobo-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 lg:p-8">
                  <p className="text-white text-sm leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500 font-medium">{member.bio}</p>
                </div>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-lobo-navy group-hover:text-lobo-accent transition-colors text-center sm:text-left">{member.name}</h3>
              <p className="text-slate-500 text-xs lg:text-sm font-bold uppercase tracking-wider mt-1 text-center sm:text-left">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;