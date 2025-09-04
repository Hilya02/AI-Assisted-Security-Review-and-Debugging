
import React from 'react';

interface AnalysisResultProps {
  content: string;
}

const parseContent = (text: string) => {
  const parts = text.split(/(\`\`\`[\s\S]*?\`\`\`)/g);
  
  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const code = part.replace(/```(javascript|typescript|js|ts|html|css|json|sql|bash|sh)?\n/i, '').replace(/```$/, '');
      return (
        <div key={index} className="bg-gray-900 rounded-md my-4">
          <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
            <code>{code.trim()}</code>
          </pre>
        </div>
      );
    }

    const lines = part.split('\n');
    return (
      <div key={index}>
        {lines.map((line, lineIndex) => {
          if (line.startsWith('### ')) {
            return (
              <h3 key={lineIndex} className="text-lg font-semibold mt-6 mb-2 text-blue-300">
                {line.substring(4)}
              </h3>
            );
          }
          if (line.startsWith('* ')) {
            return (
              <li key={lineIndex} className="ml-5 list-disc text-gray-300">
                {line.substring(2)}
              </li>
            );
          }
           if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
            return (
              <li key={lineIndex} className="ml-5 list-decimal text-gray-300">
                {line.substring(3)}
              </li>
            );
          }
          return <p key={lineIndex} className="text-gray-300 my-1">{line}</p>;
        })}
      </div>
    );
  });
};

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ content }) => {
  return <div className="prose prose-invert max-w-none">{parseContent(content)}</div>;
};
