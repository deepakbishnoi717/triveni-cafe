import React, { useRef, useState } from "react";
import { MenuItem } from "../data";

interface MenuCardProps {
  item: MenuItem;
  key?: string;
}

export default function MenuCard({ item }: MenuCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X relative to card bounds
    const y = e.clientY - rect.top;  // mouse Y relative to card bounds
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt calculations (capped to 12 degrees for an elegant, non-gimmicky look)
    const tiltY = ((x - centerX) / centerX) * 12;
    const tiltX = -((y - centerY) / centerY) * 12;

    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      id={`menu-card-${item.id}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.03 : 1}, ${isHovered ? 1.03 : 1}, 1)`,
        transition: isHovered ? "transform 0.05s linear" : "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      className={`group relative flex flex-col justify-between p-6 bg-mahogany/90 border rounded-xl overflow-hidden cursor-pointer h-full
        ${isHovered ? "border-gold box-glow-gold shadow-[0_15px_35px_rgba(0,0,0,0.6)]" : "border-gold/30 shadow-[0_10px_25px_rgba(0,0,0,0.4)]"}`}
    >
      {/* Decorative brass corner highlights on hover */}
      <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l border-gold transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r border-gold transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

      {/* Gold/Orange highlight glow inside */}
      <div 
        className="absolute -inset-px bg-gradient-to-tr from-terracotta/10 to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
      />

      {/* Tag indicator */}
      <div className="flex justify-between items-start mb-6">
        <span className="font-mono text-[9px] tracking-widest text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20 select-none">
          {item.tag}
        </span>
        <span className="font-mono text-xs text-gold/60 font-semibold select-none">
          011 / {item.id.slice(0, 4).toUpperCase()}
        </span>
      </div>

      {/* Food Emoji & Name */}
      <div className="mb-4 transform group-hover:translate-z-10 transition-transform duration-300">
        <div className="text-4xl mb-3 select-none filter drop-shadow-md transform group-hover:scale-110 transition-transform duration-300 origin-left">
          {item.emoji}
        </div>
        <h3 className="font-display text-2xl text-cream font-medium tracking-wide group-hover:text-gold transition-colors duration-300">
          {item.name}
        </h3>
      </div>

      {/* Description */}
      <p className="text-cream/70 text-xs leading-relaxed font-body mb-6 group-hover:text-cream transition-colors duration-300">
        {item.description}
      </p>

      {/* Price section */}
      <div className="mt-auto pt-4 border-t border-gold/10 flex justify-between items-center">
        <span className="font-mono text-[10px] tracking-wider text-cream/40 uppercase">PRICE</span>
        <span className="font-mono text-sm text-gold font-bold tracking-wider">
          ₹{item.price}.00
        </span>
      </div>
    </div>
  );
}
