
import React from 'react';

interface GeneratedVisualsProps {
  images: string[];
}

export const GeneratedVisuals: React.FC<GeneratedVisualsProps> = ({ images }) => {
  return (
    <div className="w-full mb-8">
      <h3 className="text-2xl font-bold text-gray-100 mb-4 text-center">
        Generated Scene Images
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {images.map((src, index) => (
          <div key={index} className="bg-gray-800 p-2 rounded-lg shadow-md animate-fade-in">
            <img 
              src={src} 
              alt={`Generated scene ${index + 1}`} 
              className="w-full h-full object-cover rounded"
            />
            <p className="text-center text-sm text-gray-400 mt-2">Scene {index + 1}</p>
          </div>
        ))}
      </div>
       <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
