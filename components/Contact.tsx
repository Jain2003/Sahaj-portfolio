import React, { useState } from 'react';
import Section from './ui/Section';
import { Send, Download, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      alert("Thanks for your message! I'll get back to you soon.");
      setIsSubmitting(false);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <Section id="contact" title="Get In Touch" subtitle="Have a project in mind or just want to discuss tech?">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            I'm always interested in hearing about new ideas, particularly involving embedded systems, edge AI, or low-level software challenges.
            Feel free to reach out!
          </p>

          <div className="space-y-6 mb-10">
            <div className="flex items-center space-x-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                <a href="mailto:sahaj021002@gmail.com" className="font-medium hover:text-accent transition-colors">sahaj021002@gmail.com</a>
              </div>
            </div>
          </div>

          <a 
            href="resume.pdf"
            download
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 rounded text-white hover:bg-accent hover:text-black hover:border-accent transition-all duration-300 group"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            <span>Download Resume</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-card p-8 rounded-2xl border border-white/5 shadow-2xl">
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input 
                type="text" 
                id="name"
                required
                value={formState.name}
                onChange={(e) => setFormState({...formState, name: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                id="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({...formState, email: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                id="message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                placeholder="What's on your mind..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent text-black font-bold py-4 rounded-lg hover:bg-accent-hover transition-colors flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={18} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default Contact;