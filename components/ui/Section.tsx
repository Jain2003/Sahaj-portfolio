import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "" }) => {
  return (
    <section id={id} className={`pt-10 md:pt-20 min-h-[auto] md:min-h-[40vh] flex flex-col justify-center ${className}`}>
      {(title || subtitle) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-6 md:mb-12"
        >
          {title && (
            <h2 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4 flex items-center">
              <span className="text-accent mr-2">/</span>
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Section;