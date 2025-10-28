
import React, { useState } from 'react';
import { Tool } from './types';
import Header from './components/Header';
import TabSelector from './components/TabSelector';
import ImageToVideoGenerator from './components/ImageToVideoGenerator';
import ImageGenerator from './components/ImageGenerator';
import BackgroundRemover from './components/BackgroundRemover';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>(Tool.IMAGE_GENERATOR);

  const renderActiveTool = () => {
    switch (activeTool) {
      case Tool.IMAGE_TO_VIDEO:
        return <ImageToVideoGenerator />;
      case Tool.IMAGE_GENERATOR:
        return <ImageGenerator />;
      case Tool.BACKGROUND_REMOVER:
        return <BackgroundRemover />;
      default:
        return <ImageGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-4xl">
        <Header />
        <TabSelector activeTool={activeTool} onSelectTool={setActiveTool} />
        <main className="mt-6">
          {renderActiveTool()}
        </main>
      </div>
    </div>
  );
};

export default App;
