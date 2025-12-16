import React from 'react';
import Section from './ui/Section';
import { Terminal, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me" subtitle="Navigating the depths of low-level systems.">
      <div className="flex flex-col gap-8 md:gap-12">
        <div className="space-y-6 text-gray-300 leading-relaxed text-base md:text-lg">
          <p>
            I am a Software Engineer based in Hyderabad, India, currently working at <span className="text-accent font-semibold">Qualcomm</span>. I am a graduate of the National Institute of Technology, Tiruchirappalli.
          </p>
          <p>
            My technical interests gravitate towards the lower levels of the software stack. I am passionate about understanding how operating systems manage hardware resources and exploring the intersection of AI and embedded devices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
           <Card icon={<Cpu size={32} />} title="Edge AI" desc="Exploring ML model optimization for constrained mobile hardware." />
           <Card icon={<Terminal size={32} />} title="System Programming" desc="Starting off in this field with drivers in userspace, willing to expand knowledge into kernel development." />
        </div>
      </div>
    </Section>
  );
};

const Card = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-6 bg-dark-card border border-white/5 rounded hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 group h-full">
    <div className="mb-4 text-gray-400 group-hover:text-accent transition-colors">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

export default About;