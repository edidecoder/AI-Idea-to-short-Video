
import React, { useState, useRef } from 'react';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import { LogPanel } from './components/LogPanel';
import { VideoPlayer } from './components/VideoPlayer';
import { GeneratedVisuals } from './components/GeneratedVisuals';

const App: React.FC = () => {
  const [logs, setLogs] = useState<string[]>(['[INFO] System idle. Enter a story idea to begin.']);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [isAwaitingDownload, setIsAwaitingDownload] = useState<boolean>(false);
  const [story, setStory] = useState<string>('');
  const [sceneImages, setSceneImages] = useState<string[]>([]);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSteps = 4; // AI Director -> Visuals -> Audio -> Processing
  const videoUrl = "https://videos.pexels.com/video-files/853875/853875-hd_720_1366_25fps.mp4";

  const getLogMessages = (storyIdea: string) => [
    `Sending story to Google Gemini for parsing: "${storyIdea}"`,
    'Received structured JSON with 3 scenes.',
    'Generating reference image for Scene 1 with Nano Banana...',
    'Animating Scene 1...',
    'Generating reference image for Scene 2 with Nano Banana...',
    'Animating Scene 2...',
    'Generating reference image for Scene 3 with Nano Banana...',
    'Animating Scene 3...',
    'Generating voice over using Google Text-to-Speech...',
    'Received audio file for voice over.',
    'All assets generated. Assembling with FFmpeg...',
    '--> Concatenating scene 1 & 2...',
    '--> Adding scene 3 to sequence...',
    '--> Mixing voice over track...',
    '--> Formatting final output to 1080x1920...',
    'Final video created successfully.',
    '--> Video is ready to download.',
  ];

  const addLog = (message: string) => {
    setLogs(prevLogs => [...prevLogs, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const startAutomation = () => {
    const logMessages = getLogMessages(story);
    setLogs(['[INFO] Automation process started...']);
    setCurrentStep(0);
    setIsComplete(false);
    setIsAwaitingDownload(false);
    setSceneImages([]);
    
    let logIndex = 0;
    
    const processStep = (step: number) => {
      if (step >= totalSteps) { 
        if(intervalRef.current) clearInterval(intervalRef.current);
        addLog(logMessages[logMessages.length - 1]);
        setIsAwaitingDownload(true);
        return;
      }
      
      setCurrentStep(step);

      // When visual generation step is about to start, "generate" images
      if (step === 1) {
        // Simulate fetching unique images for each scene
        const newImages = [
          `https://picsum.photos/seed/${story.slice(0, 5)}-1/400/225`,
          `https://picsum.photos/seed/${story.slice(0, 5)}-2/400/225`,
          `https://picsum.photos/seed/${story.slice(0, 5)}-3/400/225`,
        ];
        // We set the images after a short delay to sync with the logs
        setTimeout(() => setSceneImages(newImages), 2100); 
      }

      const stepLogsCountMap = [2, 6, 2, 6]; // Logs per step: AI, Visuals, Audio, Processing
      const stepLogsCount = stepLogsCountMap[step];

      let logsForThisStep = 0;
      
      const logInterval = setInterval(() => {
        if (logIndex < logMessages.length - 1 && logsForThisStep < stepLogsCount) {
          addLog(logMessages[logIndex]);
          logIndex++;
          logsForThisStep++;
        } else {
          clearInterval(logInterval);
          processStep(step + 1);
        }
      }, 700);
      intervalRef.current = logInterval;
    };

    processStep(0);
  };

  const handleDownload = () => {
    addLog('[INFO] Download initiated for ai-generated-video.mp4');
    const link = document.createElement('a');
    link.href = videoUrl;
    link.setAttribute('download', 'ai-generated-video.mp4');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsAwaitingDownload(false);
    setIsComplete(true); 
  };
  
  const handleReject = () => {
    addLog('[WARN] Video rejected by user. Resetting workflow.');
    setIsAwaitingDownload(false); 
    setTimeout(() => {
      resetAutomation();
    }, 1200);
  };

  const resetAutomation = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setCurrentStep(-1);
    setLogs(['[INFO] System idle. Enter a story idea to begin.']);
    setIsComplete(false);
    setIsAwaitingDownload(false);
    setStory('');
    setSceneImages([]);
  };

  const isRunning = currentStep > -1 && !isComplete && !isAwaitingDownload;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-8">
      <div className="container mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 mb-2">
            AI Idea-to-Video Pipeline
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            A functional simulation of turning a simple idea into a complete, voice-narrated video.
          </p>
        </header>

        <main>
          <div className="w-full max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-lg p-6">
            <label htmlFor="story-idea" className="block text-xl font-bold text-gray-100 mb-3 text-center">
              Enter Your Video Idea
            </label>
            <textarea
              id="story-idea"
              rows={3}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition disabled:opacity-50 text-center text-lg"
              placeholder="e.g., A tiny dragon who is afraid of heights"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              disabled={isRunning}
              aria-required="true"
            />
          </div>

          <div className="flex justify-center my-8">
            {!isComplete && !isAwaitingDownload && (
              <button 
                onClick={startAutomation}
                disabled={isRunning || story.trim() === ''}
                className="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
              >
                {isRunning ? 'Generating Video...' : 'Create Video'}
              </button>
            )}
            {(isComplete || isAwaitingDownload) && (
               <button 
                onClick={resetAutomation}
                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
              >
                Start New Idea
              </button>
            )}
          </div>

          <ArchitectureDiagram currentStep={currentStep} />
          
          {(isAwaitingDownload || isComplete || sceneImages.length > 0) && (
            <div className="w-full max-w-4xl mx-auto mt-12 flex flex-col items-center">
              {sceneImages.length > 0 && <GeneratedVisuals images={sceneImages} />}
              {(isAwaitingDownload || isComplete) && (
                <>
                  <VideoPlayer src={videoUrl} isComplete={isComplete} />
                  {isAwaitingDownload && (
                    <div className="flex justify-center items-center space-x-4 mt-4">
                      <button
                        onClick={handleDownload}
                        className="px-6 py-2 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition-all duration-300"
                      >
                        Download Video
                      </button>
                       <button
                        onClick={handleReject}
                        className="px-6 py-2 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-red-700 transition-all duration-300"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <LogPanel logs={logs} />
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Architecture visualization by a Senior Frontend React Engineer.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
