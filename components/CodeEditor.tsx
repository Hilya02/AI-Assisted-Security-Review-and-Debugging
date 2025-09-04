
import React from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange }) => {
  return (
    <div className="relative flex-grow h-full">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck="false"
        className="w-full h-full p-4 font-mono text-sm bg-[#1a1b26] text-gray-300 border border-gray-700/50 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
        placeholder="Paste your code here..."
      />
    </div>
  );
};
