
import React from 'react';
import { CheckIcon, SpinnerIcon } from './icons';

export type NodeStatus = 'pending' | 'processing' | 'success';

export interface NodeData {
  title: string;
  description:string;
  techStack: string[];
  icon: React.ReactNode;
  details?: string[];
}

interface ArchitectureNodeProps extends NodeData {
  status: NodeStatus;
}

const TechPill: React.FC<{ tech: string }> = ({ tech }) => {
  const colorMap: { [key: string]: string } = {
    'Google Sheets': 'bg-green-800 border-green-600',
    'n8n': 'bg-purple-800 border-purple-600',
    'FastAPI': 'bg-teal-800 border-teal-600',
    'Google Gemini': 'bg-blue-800 border-blue-600',
    'gemini-2.5-flash-image': 'bg-sky-800 border-sky-600',
    'gemini-2.5-flash-preview-tts': 'bg-pink-800 border-pink-600',
    'Flux': 'bg-sky-800 border-sky-600',
    'Midjourney': 'bg-indigo-800 border-indigo-600',
    'Kling': 'bg-pink-800 border-pink-600',
    'Luma': 'bg-cyan-800 border-cyan-600',
    'RunwayML': 'bg-gray-700 border-gray-500',
    'FFmpeg': 'bg-lime-800 border-lime-600',
    'YouTube API': 'bg-red-800 border-red-600',
    'Official APIs': 'bg-gray-600 border-gray-400'
  };
  const color = colorMap[tech] || 'bg-gray-700 border-gray-500';

  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full text-gray-200 border ${color}`}>
      {tech}
    </span>
  );
};


export const ArchitectureNode: React.FC<ArchitectureNodeProps> = ({ title, description, techStack, icon, details, status }) => {
  const statusStyles: { [key in NodeStatus]: string } = {
    pending: 'border-gray-700',
    processing: 'border-purple-600 shadow-purple-500/30 animate-pulse',
    success: 'border-green-600 shadow-green-500/20'
  };

  const statusIcon: { [key in NodeStatus]: React.ReactNode } = {
    pending: null,
    processing: <SpinnerIcon />,
    success: <CheckIcon />
  };

  return (
    <div className={`w-full max-w-4xl bg-gray-800/50 backdrop-blur-sm border rounded-2xl shadow-lg p-6 transform transition-all duration-500 ${statusStyles[status]}`}>
      <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="flex-shrink-0 w-16 h-16 bg-gray-700/50 rounded-xl flex items-center justify-center border border-gray-600 text-purple-400">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <h3 className="text-xl font-bold text-gray-100">{title}</h3>
            <div className="ml-3">{statusIcon[status]}</div>
          </div>
          <p className="text-gray-400 mb-4">{description}</p>
          {details && (
            <ul className="list-none space-y-2 mb-4">
              {details.map((detail, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-4 h-4 mr-2 mt-1 text-purple-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span className="text-gray-300 text-sm">{detail}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2">
            {techStack.map(tech => <TechPill key={tech} tech={tech} />)}
          </div>
        </div>
      </div>
    </div>
  );
};
