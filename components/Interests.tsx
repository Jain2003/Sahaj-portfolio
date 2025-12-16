import React from 'react';
import Section from './ui/Section';
import { Clapperboard, Headphones, Trophy, Plane, ExternalLink } from 'lucide-react';

const Interests: React.FC = () => {
  return (
    <Section id="interests" title="Interests" subtitle="" className="!min-h-0 !pt-8 !pb-8 md:!pt-12 md:!pb-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 h-auto md:h-56">
        
        {/* Short Film Writing */}
        <FlipCard icon={<Clapperboard size={24} className="md:w-8 md:h-8" />} title="Short Film Writing">
          <div className="flex flex-col items-center justify-center h-full p-2 md:p-4 text-center">
             <p className="text-[10px] md:text-xs text-gray-300 mb-2 md:mb-4 leading-tight">Scripting narratives and crafting visual stories.</p>
             <a 
               href="https://drive.google.com" 
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-flex items-center space-x-1 md:space-x-2 px-3 py-1.5 md:px-4 md:py-2 bg-accent text-black rounded-full text-[10px] md:text-xs font-bold hover:bg-white transition-colors"
             >
               <span>View Scripts</span>
               <ExternalLink size={10} className="md:w-3 md:h-3" />
             </a>
          </div>
        </FlipCard>

        {/* Music */}
        <FlipCard icon={<Headphones size={24} className="md:w-8 md:h-8" />} title="Music">
          <a 
            href="https://open.spotify.com/user/31mqo27ng57kc4hbbbaw77fp367q?si=c8b22a9bf0db478c" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center h-full w-full bg-[#1DB954] text-black p-2 md:p-4 hover:bg-[#1ed760] transition-colors rounded-xl"
          >
            <Headphones size={28} className="mb-2 md:w-8 md:h-8" />
            <span className="font-bold text-xs md:text-base">Open Spotify</span>
          </a>
        </FlipCard>

        {/* Sports */}
        <FlipCard icon={<Trophy size={24} className="md:w-8 md:h-8" />} title="Sports">
          <div className="flex flex-col items-center justify-center h-full p-2 md:p-4 text-center bg-dark-card rounded-xl">
            <p className="text-[10px] md:text-sm text-gray-200 leading-relaxed">
              I love watching the Premier League (Arsenal ❤️) and playing Badminton.
            </p>
          </div>
        </FlipCard>

        {/* Aviation */}
        <FlipCard icon={<Plane size={24} className="md:w-8 md:h-8" />} title="Aviation">
          <div className="flex flex-col items-center justify-center h-full p-2 md:p-4 text-center">
            <p className="text-[10px] md:text-xs text-gray-400 mb-2 md:mb-3 leading-tight">Aviation business case studies.</p>
            <a 
              href="https://medium.com/@sahaj021002"
              target="_blank" 
              rel="noopener noreferrer"
              className="px-3 py-1.5 md:px-4 md:py-2 border border-accent text-accent text-[10px] md:text-xs font-bold rounded-full hover:bg-accent hover:text-black transition-colors"
            >
              Read on Medium
            </a>
          </div>
        </FlipCard>

      </div>
    </Section>
  );
};

const FlipCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <div className="group h-40 md:h-full [perspective:1000px]">
    <div className="relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-lg hover:shadow-accent/20 rounded-xl">
      
      {/* Front */}
      <div className="absolute inset-0 w-full h-full bg-dark-card border border-white/5 rounded-xl flex flex-col items-center justify-center p-2 md:p-4 [backface-visibility:hidden] z-20">
        <div className="mb-2 md:mb-3 text-gray-400 group-hover:text-accent transition-colors">{icon}</div>
        <h4 className="font-bold text-gray-200 text-sm md:text-base text-center">{title}</h4>
      </div>

      {/* Back */}
      <div className="absolute inset-0 w-full h-full bg-dark-card border border-accent/30 rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden z-10">
        {children}
      </div>
    </div>
  </div>
);

export default Interests;