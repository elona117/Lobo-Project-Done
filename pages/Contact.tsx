import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowRight, Loader2, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct mailto data
    const subject = encodeURIComponent(`${formData.subject} - Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoLink = `mailto:davidbulus117@gmail.com?subject=${subject}&body=${body}`;

    // Simulate network request visual feedback, then open mail client
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Trigger the email client
      window.location.href = mailtoLink;

      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24 fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-lobo-navy mb-6 lg:mb-8 tracking-tight">Let's Talk</h1>
          <p className="text-lg lg:text-xl text-slate-600 font-light leading-relaxed">
            Whether you need a complex technical solution or strategic advice, we are ready to listen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
          
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8 lg:space-y-10 order-2 lg:order-1">
            <div className="bg-white p-8 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-xs lg:text-sm font-bold text-lobo-navy mb-6 lg:mb-8 uppercase tracking-widest">Contact Details</h3>
              <div className="space-y-8 lg:space-y-10">
                <div className="flex items-start gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 text-lobo-accent rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-50 group-hover:scale-110 transition-all duration-300">
                    <MapPin size={24} className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base lg:text-lg mb-1 lg:mb-2">Visit Us</h4>
                    <p className="text-slate-600 text-sm lg:text-base leading-relaxed">The Innovation Hub, 4th Floor<br />Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 text-lobo-accent rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-50 group-hover:scale-110 transition-all duration-300">
                    <Mail size={24} className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base lg:text-lg mb-1 lg:mb-2">Email Us</h4>
                    <a href="mailto:davidbulus117@gmail.com" className="text-slate-600 text-sm lg:text-base hover:text-lobo-accent transition-colors font-medium break-all">davidbulus117@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 lg:gap-6 group">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 text-lobo-accent rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-50 group-hover:scale-110 transition-all duration-300">
                    <Phone size={24} className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base lg:text-lg mb-1 lg:mb-2">Call Us</h4>
                    <p className="text-slate-600 text-sm lg:text-base font-medium">+254 700 000 000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-lobo-navy text-white p-8 lg:p-12 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-48 h-48 bg-lobo-accent/20 rounded-full blur-3xl group-hover:bg-lobo-accent/30 transition-colors"></div>
               <div className="relative z-10">
                 <h3 className="text-2xl lg:text-3xl font-bold mb-3 lg:mb-4 tracking-tight">Book a Call</h3>
                 <p className="text-slate-300 mb-8 lg:mb-10 text-sm lg:text-base leading-relaxed">Skip the email tag. Schedule a direct 30-minute consultation with our strategy team.</p>
                 <Button variant="primary" className="w-full justify-center group-hover:translate-x-1 transition-transform">Book Now <ArrowRight size={18} className="ml-2"/></Button>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 lg:p-14 rounded-[2rem] lg:rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 order-1 lg:order-2">
            <h3 className="text-2xl lg:text-3xl font-bold text-lobo-navy mb-8 lg:mb-10 tracking-tight">Send us a Message</h3>
            
            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 lg:p-10 text-center animate-fade-in-up">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} lg:size={40} />
                </div>
                <h4 className="text-xl lg:text-2xl font-bold text-emerald-800 mb-3 lg:mb-4">Opening Email Client...</h4>
                <p className="text-emerald-700/80 mb-6 lg:mb-8 text-sm lg:text-base">We are preparing your message to davidbulus117@gmail.com.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-emerald-700 font-bold hover:text-emerald-900 transition-colors text-sm lg:text-base"
                >
                  Create another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                  <div className="space-y-2 lg:space-y-3">
                    <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      required
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lobo-accent focus:ring-4 focus:ring-amber-50 outline-none transition-all font-medium text-slate-800 text-sm lg:text-base"
                      placeholder="John Doe"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2 lg:space-y-3">
                    <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      required
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lobo-accent focus:ring-4 focus:ring-amber-50 outline-none transition-all font-medium text-slate-800 text-sm lg:text-base"
                      placeholder="john@company.com"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                
                <div className="space-y-2 lg:space-y-3">
                  <label htmlFor="subject" className="text-xs font-bold text-slate-500 uppercase tracking-widest">Service Interest</label>
                  <div className="relative">
                    <select 
                      id="subject" 
                      name="subject" 
                      value={formData.subject}
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lobo-accent focus:ring-4 focus:ring-amber-50 outline-none transition-all appearance-none font-medium text-slate-800 cursor-pointer text-sm lg:text-base"
                      onChange={handleChange}
                    >
                      <option>General Inquiry</option>
                      <option>IT Consulting Project</option>
                      <option>Development Consulting</option>
                      <option>Training & Capacity Building</option>
                      <option>Procurement Support</option>
                    </select>
                    <div className="absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 lg:space-y-3">
                  <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-widest">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    rows={6}
                    required
                    className="w-full px-4 py-3 lg:px-5 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lobo-accent focus:ring-4 focus:ring-amber-50 outline-none transition-all font-medium text-slate-800 resize-none text-sm lg:text-base"
                    placeholder="Tell us about your project or challenge..."
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="pt-4 lg:pt-6">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="w-full sm:w-auto px-10 lg:px-14 py-3 lg:py-4 text-base lg:text-lg shadow-xl shadow-amber-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="animate-spin" size={20} /> Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;