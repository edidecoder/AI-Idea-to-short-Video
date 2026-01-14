
import React, { useEffect, useRef } from 'react';

interface LogPanelProps {
  logs: string[];
}

export const LogPanel: React.FC<LogPanelProps> = ({ logs }) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogColor = (log: string) => {
    if (log.includes('finished successfully')) return 'text-green-400';
    if (log.includes('review')) return 'text-yellow-400';
    if (log.includes('[WARN]')) return 'text-red-400';
    return 'text-cyan-400';
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-gray-900/70 backdrop-blur-sm border border-gray-700 rounded-xl shadow-lg">
      <div className="px-4 py-2 border-b border-gray-700">
        <h4 className="text-lg font-semibold text-gray-300">Automation Logs</h4>
      </div>
      <div
        ref={logContainerRef}
        className="h-64 p-4 font-mono text-sm text-gray-400 overflow-y-auto"
      >
        {logs.map((log, index) => (
          <p key={index} className="leading-relaxed">
            <span className={getLogColor(log)}>
              {log.split('] ')[0]}]
            </span>
            <span className="text-gray-300 ml-2">
              {log.split('] ')[1]}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
};
