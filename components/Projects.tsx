import React from 'react';
import Section from './ui/Section';
import { ExternalLink, Github, Cpu } from 'lucide-react';
import { Project } from '../types';

const projectsData: Project[] = [
  {
    id: 1,
    title: "Linux Scheduler Study",
    description: "An experimental study and implementation of a custom process scheduler within the Linux kernel, focusing on optimizing context switching for specific workloads.",
    tags: ["C", "Linux Kernel", "OS Internals"],
    link: "#",
    image: "https://picsum.photos/seed/kernel/800/600"
  },
  {
    id: 2,
    title: "Edge AI Object Detection",
    description: "Personal project implementing YOLO on ARM-based development boards using TensorFlow Lite to understand hardware acceleration pipelines.",
    tags: ["Python", "C++", "TensorFlow Lite", "OpenCV"],
    link: "#",
    image: "https://picsum.photos/seed/edgeai/800/600"
  },
  {
    id: 3,
    title: "AOSP Customization",
    description: "Built and customized Android from source (AOSP) to explore the build system, HAL layers, and memory management optimizations.",
    tags: ["AOSP", "Java", "C++", "Make"],
    link: "#",
    image: "https://picsum.photos/seed/android/800/600"
  },
  {
    id: 4,
    title: "IoT Sensor Network",
    description: "Designed a lightweight sensor mesh network using ESP32 modules and MQTT to monitor environmental data efficiently.",
    tags: ["Embedded C", "MQTT", "FreeRTOS"],
    link: "#",
    image: "https://picsum.photos/seed/iot/800/600"
  }
];

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Personal Projects" subtitle="Explorations in code and silicon.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {projectsData.map((project) => (
          <div key={project.id} className="group relative bg-dark-card rounded-lg overflow-hidden border border-white/5 hover:border-accent/50 transition-all duration-300">
            <div className="aspect-video overflow-hidden">
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-300" />
            </div>
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <div className="flex justify-between items-start mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="bg-accent/10 p-2 rounded text-accent backdrop-blur-md">
                   <Cpu size={20} />
                </div>
                <div className="flex gap-4">
                  <a href={project.link} className="text-gray-300 hover:text-accent transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.link} className="text-gray-300 hover:text-accent transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                {project.title}
              </h3>
              
              <p className="text-gray-300 mb-4 text-sm line-clamp-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 group-hover:line-clamp-none">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-mono text-accent">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 md:mt-12 text-center">
        <a href="https://github.com/Jain2003" className="inline-block border-b border-accent text-accent pb-1 hover:text-white hover:border-white transition-all">
          View Full Project Archive
        </a>
      </div>
    </Section>
  );
};

export default Projects;