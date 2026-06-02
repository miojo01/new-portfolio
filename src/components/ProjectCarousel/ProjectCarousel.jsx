import React, { useState } from 'react';
import ChromaGrid from '../ChromaGrid/ChromaGrid';

const ProjectCarousel = ({ items, onItemClick }) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const next = () => setPage((page + 1) % totalPages);
  const prev = () => setPage((page - 1 + totalPages) % totalPages);

  return (
    <div className="relative w-full">
      <div className="w-full">
        <ChromaGrid 
          items={items} 
          page={page}
          itemsPerPage={itemsPerPage}
          onItemClick={onItemClick} 
          radius={500} 
          damping={0.45} 
          fadeOut={0.6} 
          ease="power3.out" 
        />
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <button 
            onClick={prev} 
            className="w-12 h-12 flex items-center justify-center bg-zinc-900/80 hover:bg-violet-600 text-white rounded-full transition-colors border border-zinc-700 hover:border-violet-400"
            aria-label="Previous page"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>
          
          <div className="flex items-center gap-3">
            {Array.from({length: totalPages}).map((_, i) => (
              <button 
                key={i} 
                onClick={() => setPage(i)}
                className={`transition-all rounded-full ${i === page ? 'w-6 h-2 bg-violet-500' : 'w-2 h-2 bg-zinc-600 hover:bg-zinc-400'}`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={next} 
            className="w-12 h-12 flex items-center justify-center bg-zinc-900/80 hover:bg-violet-600 text-white rounded-full transition-colors border border-zinc-700 hover:border-violet-400"
            aria-label="Next page"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default ProjectCarousel;
