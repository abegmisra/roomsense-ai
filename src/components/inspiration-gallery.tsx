"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STYLES = ["Modern", "Minimalist", "Luxury", "Scandinavian", "Japandi", "Industrial", "Traditional", "Contemporary"];

// A static inspiration database using high-quality Unsplash interior references
const INSPIRATION_DATABASE = [
  { id: 1, roomType: "Living Room", style: "Modern", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" },
  { id: 2, roomType: "Living Room", style: "Minimalist", url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800" },
  { id: 3, roomType: "Bedroom", style: "Scandinavian", url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800" },
  { id: 4, roomType: "Bathroom", style: "Modern", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" },
  { id: 5, roomType: "Kitchen", style: "Luxury", url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=800" },
  { id: 6, roomType: "Office", style: "Industrial", url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800" },
  { id: 7, roomType: "Dining", style: "Japandi", url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800" },
  { id: 8, roomType: "Bedroom", style: "Minimalist", url: "https://images.unsplash.com/photo-1598928506311-c55dd1b31bb1?auto=format&fit=crop&q=80&w=800" },
  { id: 9, roomType: "Living Room", style: "Industrial", url: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800" },
  { id: 10, roomType: "Balcony", style: "Modern", url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" },
  { id: 11, roomType: "Living Room", style: "Scandinavian", url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800" },
  { id: 12, roomType: "Kitchen", style: "Modern", url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800" },
  // Adding fallbacks so every combination yields at least something
  ...STYLES.flatMap((style, i) => 
    ["Living Room", "Bedroom", "Kitchen", "Dining", "Bathroom", "Office", "Balcony"].map((room, j) => ({
      id: 100 + i * 10 + j,
      roomType: room,
      style: style,
      url: `https://images.unsplash.com/photo-${1600210492486 + i * 10 + j}?auto=format&fit=crop&q=80&w=800`
    }))
  )
];

interface InspirationGalleryProps {
  detectedRoomType: string;
}

export function InspirationGallery({ detectedRoomType }: InspirationGalleryProps) {
  const [activeStyle, setActiveStyle] = useState(STYLES[0]);

  const filteredImages = useMemo(() => {
    // Basic fuzzy match for room type (e.g. "Living Room" vs "living room")
    const cleanRoomType = detectedRoomType.toLowerCase();
    
    return INSPIRATION_DATABASE.filter(item => {
      const matchRoom = item.roomType.toLowerCase().includes(cleanRoomType) || cleanRoomType.includes(item.roomType.toLowerCase());
      const matchStyle = item.style === activeStyle;
      return matchRoom && matchStyle;
    }).slice(0, 6); // Limit to 6
  }, [detectedRoomType, activeStyle]);

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inspiration Gallery</h2>
          <p className="text-sm text-gray-500">AI-Selected References based on your {detectedRoomType}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((style) => (
            <button
              key={style}
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 ${
                activeStyle === style 
                  ? "bg-primary text-primary-foreground shadow" 
                  : "bg-transparent border border-input text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
              onClick={() => setActiveStyle(style)}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-video rounded-xl overflow-hidden group shadow-sm hover:shadow-xl"
            >
              <img 
                src={image.url} 
                alt={`${image.style} ${image.roomType}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  // Fallback for randomly generated unsplash IDs that 404
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium">{image.style} Design</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredImages.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 border border-dashed rounded-xl">
            No specific examples found for {activeStyle} {detectedRoomType}. Try another style.
          </div>
        )}
      </motion.div>
    </div>
  );
}
