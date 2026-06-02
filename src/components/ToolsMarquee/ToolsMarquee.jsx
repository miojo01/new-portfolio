import React from 'react';
import ShinyText from '../ShinyText/ShinyText';
import './ToolsMarquee.css';

const ToolsMarquee = ({ tools }) => {
  return (
    <div className="tools-marquee-wrapper relative overflow-hidden w-full max-w-full my-8">
      {/* Gradient edges for smooth fade out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-900 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-900 to-transparent z-10 pointer-events-none"></div>
      
      <div className="tools-marquee-content flex w-max">
        {/* Render 3 identical sets to ensure infinite seamless scrolling */}
        {[1, 2, 3].map((setIndex) => (
          <div key={setIndex} className="flex gap-4 px-2">
            {tools.map((tool, idx) => (
              <div
                key={`${setIndex}-${idx}`}
                className="flex items-center gap-4 p-4 border border-zinc-700 rounded-xl bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800/80 transition-all duration-300 w-72 flex-shrink-0 shadow-lg cursor-default"
              >
                <img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-16 h-16 object-contain bg-zinc-800 p-2 rounded-lg"
                />
                <div className="flex flex-col overflow-hidden">
                  <div className="truncate">
                    <ShinyText
                      text={tool.nama}
                      disabled={false}
                      speed={3}
                      className="text-lg font-semibold block"
                    />
                  </div>
                  <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolsMarquee;
