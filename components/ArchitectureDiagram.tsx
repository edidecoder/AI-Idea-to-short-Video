
import React from 'react';
import { ArchitectureNode, NodeData, NodeStatus } from './ArchitectureNode';
import { Connector } from './Connector';
import { GeminiIcon, ImageIcon, VideoIcon, FFmpegIcon, TTSIcon } from './icons';

const diagramData: NodeData[] = [
  {
    title: '1. AI Director: Story Parsing',
    description: 'The story idea is sent to a powerful LLM to be parsed and structured into a scene-by-scene JSON object, ready for the generation pipelines.',
    techStack: ['Google Gemini'],
    icon: <GeminiIcon />,
    details: ['Input: Raw story text.', 'Output: Structured JSON with prompts for each scene.']
  },
  {
    title: '2. Visual Generation Pipeline',
    description: 'The system iterates through the JSON scenes, generating and animating visuals for each one.',
    techStack: ['gemini-2.5-flash-image'],
    icon: <div className="flex space-x-2"><ImageIcon /><VideoIcon /></div>,
    details: [
      'Generates a reference image for each scene prompt.',
      'Animates the reference image using an image-to-video API.'
    ]
  },
  {
    title: '3. Audio Layer: Voice Over Generation',
    description: 'The original story text is converted into a natural-sounding voice over, ready to be mixed with the video.',
    techStack: ['gemini-2.5-flash-preview-tts'],
    icon: <TTSIcon />,
    details: ['Input: Raw story text.', 'Output: Single MP3 audio file.']
  },
  {
    title: '4. Processing Layer: Assembly',
    description: 'All generated video clips and the voice over are combined into a single, final video file, formatted for social media.',
    techStack: ['FFmpeg'],
    icon: <FFmpegIcon />,
    details: ['Concatenates MP4 clips.', 'Mixes in the generated voice over.', 'Resizes and formats to 1080x1920 (9:16 aspect ratio).']
  }
];

interface ArchitectureDiagramProps {
  currentStep: number;
}

const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ currentStep }) => {
  return (
    <div className="flex flex-col items-center space-y-4">
      {diagramData.map((node, index) => {
        let status: NodeStatus = 'pending';
        if (index < currentStep) {
          status = 'success';
        } else if (index === currentStep) {
          status = 'processing';
        }

        return (
          <React.Fragment key={index}>
            <ArchitectureNode {...node} status={status} />
            {index < diagramData.length - 1 && <Connector />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ArchitectureDiagram;
