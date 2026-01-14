
import React from 'react';

interface VideoPlayerProps {
  src: string;
  isComplete: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, isComplete }) => {
  return (
    <div className="flex flex-col items-center">
        <h3 className="text-2xl font-bold text-gray-100 mb-4 text-center">
          {isComplete ? "Video Downloaded" : "Video Ready for Download"}
        </h3>
        <div className="w-full max-w-xs bg-gray-900/70 backdrop-blur-sm border border-gray-700 rounded-3xl p-3 shadow-lg">
            <div className="aspect-[9/16] w-full bg-black rounded-xl overflow-hidden">
                <video 
                    src={src} 
                    className="w-full h-full object-cover"
                    controls 
                    autoPlay 
                    loop 
                    muted
                />
            </div>
        </div>
    </div>
  );
};
