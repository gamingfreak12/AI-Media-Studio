
import React, { useState, useCallback } from 'react';
import { generateImage } from '../services/geminiService';
import LoadingSpinner from './common/LoadingSpinner';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    try {
      const imageUrl = await generateImage(prompt);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(`Failed to generate image: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-md">
      <div className="flex flex-col gap-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A majestic lion wearing a crown, cinematic lighting, ultra-realistic"
          className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none transition-colors duration-300 h-28 resize-none"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt}
          className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-md hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
        >
          {isLoading ? 'Generating...' : 'Generate Image'}
        </button>
      </div>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      <div className="mt-6 min-h-[300px] flex items-center justify-center bg-gray-900/50 rounded-lg">
        {isLoading && <LoadingSpinner message="Creating your masterpiece..." />}
        {generatedImage && (
          <img src={generatedImage} alt="Generated" className="max-w-full max-h-[512px] object-contain rounded-md" />
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
