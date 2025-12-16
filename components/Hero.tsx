import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[65vh] lg:min-h-screen flex items-center justify-center relative overflow-hidden pt-20 lg:pt-0">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-48 h-48 md:w-72 md:h-72 bg-accent/20 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px] animate-blob opacity-20"></div>
      <div className="absolute top-0 -right-4 w-48 h-48 md:w-72 md:h-72 bg-blue-500/20 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px] animate-blob animation-delay-2000 opacity-20"></div>
      <div className="absolute -bottom-8 left-20 w-48 h-48 md:w-72 md:h-72 bg-teal-500/20 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px] animate-blob animation-delay-4000 opacity-20"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 z-10"
        >
          <p className="text-accent font-mono text-base md:text-lg mb-2 md:mb-4">Hello, World! I am</p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight">
            Sahaj <br />
            <span className="text-gray-500 text-3xl sm:text-5xl lg:text-7xl block mt-2">Software Engineer.</span>
          </h1>
          
          <div className="flex items-center space-x-6 pt-4 md:pt-6">
            <SocialLink href="https://github.com/Jain2003" icon={<Github size={24} />} />
            <SocialLink href="https://www.linkedin.com/in/sahajjain02/" icon={<Linkedin size={24} />} />
            <SocialLink href="mailto:sahaj021002@gmail.com" icon={<Mail size={24} />} />
            <SocialLink href="https://x.com/sahaj_021002" icon={<XIcon />} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
             <div className="absolute inset-0 border-2 border-accent/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
             <div className="absolute inset-4 border-2 border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
             <img 
               src="https://picsum.photos/seed/tech/600/600?grayscale" 
               alt="Sahaj Profile" 
               className="absolute inset-8 w-[calc(100%-4rem)] h-[calc(100%-4rem)] object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-500 border-4 border-dark-card"
             />
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href}
    className="text-gray-400 hover:text-accent transform hover:-translate-y-1 transition-all duration-300"
    target="_blank"
    rel="noopener noreferrer"
  >
    {icon}
  </a>
);

// Custom X (formerly Twitter) Logo Icon
const XIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    width="24" 
    height="24" 
    className="w-6 h-6"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default Hero;