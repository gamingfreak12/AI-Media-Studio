
import React from 'react';
import { Tool } from '../types';

interface TabSelectorProps {
  activeTool: Tool;
  onSelectTool: (tool: Tool) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ activeTool, onSelectTool }) => {
  const tools = Object.values(Tool);

  return (
    <div className="flex justify-center bg-gray-800/50 rounded-lg p-1.5 backdrop-blur-sm">
      {tools.map((tool) => (
        <button
          key={tool}
          onClick={() => onSelectTool(tool)}
          className={`px-4 py-2 text-sm sm:text-base font-medium rounded-md transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 w-1/3
            ${
              activeTool === tool
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-gray-300 hover:bg-gray-700/60 hover:text-white'
            }`}
        >
          {tool}
        </button>
      ))}
    </div>
  );
};

export default TabSelector;
