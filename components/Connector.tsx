
import React from 'react';
import { ArrowDownIcon } from './icons';

export const Connector: React.FC = () => {
  return (
    <div className="h-16 w-full flex justify-center items-center" aria-hidden="true">
      <div className="w-px h-full bg-gradient-to-b from-purple-600 via-indigo-500 to-gray-800 relative">
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gray-900 p-1 rounded-full">
            <ArrowDownIcon />
        </div>
      </div>
    </div>
  );
};
