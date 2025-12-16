import React from 'react';
import Section from './ui/Section';
import { BlogPost } from '../types';
import { Clock, Calendar } from 'lucide-react';

const blogs: BlogPost[] = [
  {
    id: 1,
    title: "Deep Dive into Linux Process Scheduling",
    excerpt: "Analyzing how CFS (Completely Fair Scheduler) works and how to tune it for real-time performance workloads.",
    date: "Oct 12, 2023",
    readTime: "10 min read",
    image: "https://picsum.photos/seed/linux/600/400"
  },
  {
    id: 2,
    title: "Optimizing TensorFlow Lite for Edge Devices",
    excerpt: "Techniques for quantization and pruning to make deep learning models run smoothly on constrained ARM chips.",
    date: "Sep 28, 2023",
    readTime: "8 min read",
    image: "https://picsum.photos/seed/tensor/600/400"
  },
  {
    id: 3,
    title: "Understanding Memory Management in Android",
    excerpt: "Exploring the Low Memory Killer Daemon (LMKD) and how Android handles memory pressure compared to standard Linux.",
    date: "Sep 15, 2023",
    readTime: "12 min read",
    image: "https://picsum.photos/seed/ram/600/400"
  }
];

const Blogs: React.FC = () => {
  return (
    <Section id="blogs" title="Latest Articles" subtitle="Technical deep dives and system concepts.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {blogs.map((blog) => (
          <article key={blog.id} className="group cursor-pointer flex flex-col h-full bg-dark-card rounded-lg overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
            <div className="h-48 overflow-hidden relative">
              <img 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center text-xs text-gray-500 mb-4 space-x-4">
                <span className="flex items-center"><Calendar size={14} className="mr-1" /> {blog.date}</span>
                <span className="flex items-center"><Clock size={14} className="mr-1" /> {blog.readTime}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-200 mb-3 group-hover:text-accent transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">
                {blog.excerpt}
              </p>
              <div className="text-accent text-sm font-medium group-hover:underline">Read More &rarr;</div>
            </div>
          </article>
        ))}
      </div>
      
      <div className="mt-8 md:mt-12 text-center">
        <a href="https://medium.com/@sahaj021002" className="inline-block border-b border-accent text-accent pb-1 hover:text-white hover:border-white transition-all">
          View all my blogs
        </a>
      </div>
    </Section>
  );
};

export default Blogs;