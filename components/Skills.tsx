import React from 'react';
import Section from './ui/Section';

const languages = ['C', 'C++', 'Python', 'Java', 'Rust', 'Bash'];
const systems = ['Linux Kernel', 'Android / AOSP', 'Embedded Systems', 'Device Drivers', 'RTOS'];
const tools = ['Git', 'Docker', 'CMake', 'GDB', 'QEMU', 'Yocto', 'TensorFlow Lite'];

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I work with.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        
        {/* Languages */}
        <div className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-colors">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center">
             <span className="text-accent mr-2">/</span> Languages
           </h3>
           <div className="flex flex-wrap gap-3">
             {languages.map((skill) => (
               <SkillPill key={skill} name={skill} />
             ))}
           </div>
        </div>

        {/* Systems */}
        <div className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-colors">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center">
             <span className="text-accent mr-2">/</span> Systems
           </h3>
           <div className="flex flex-wrap gap-3">
             {systems.map((skill) => (
               <SkillPill key={skill} name={skill} />
             ))}
           </div>
        </div>

        {/* Tools */}
        <div className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-colors">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center">
             <span className="text-accent mr-2">/</span> Tools & AI
           </h3>
           <div className="flex flex-wrap gap-3">
             {tools.map((skill) => (
               <SkillPill key={skill} name={skill} />
             ))}
           </div>
        </div>

      </div>

      <div className="mt-8 md:mt-12 p-6 bg-accent/5 border border-accent/10 rounded-lg max-w-3xl mx-auto text-center">
        <h4 className="text-accent font-bold mb-2">Current Focus</h4>
        <p className="text-gray-400 text-sm leading-relaxed">
          I am trying to optmimize ML models for running them on restricted memory and compute power.
        </p>
      </div>
    </Section>
  );
};

const SkillPill = ({ name }: { name: string }) => (
  <span className="px-3 py-2 bg-white/5 border border-white/10 rounded text-gray-300 text-sm hover:text-accent hover:border-accent/50 transition-all cursor-default">
    {name}
  </span>
);

export default Skills;