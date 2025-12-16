import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black/50 border-t border-white/5 text-center">
      <div className="container mx-auto px-4">
        <p className="text-gray-500 text-sm flex items-center justify-center">
          Designed & Built with <Heart size={14} className="mx-1 text-red-500 fill-red-500" /> by Sahaj
        </p>
        <p className="text-gray-600 text-xs mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;