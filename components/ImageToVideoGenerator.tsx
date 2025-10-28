
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { generateVideoFromImage } from '../services/geminiService';
import ImageUpload from './common/ImageUpload';
import LoadingSpinner from './common/LoadingSpinner';

interface ImageData {
    base64: string;
    mimeType: string;
}

const loadingMessages = [
    "Initializing video generation...",
    "Analyzing your image and prompt...",
    "Storyboarding the first few seconds...",
    "This can take a few minutes. Rendering frames now...",
    "Adding the final touches...",
    "Almost there! Preparing your video."
];

const ImageToVideoGenerator: React.FC = () => {
    const [sourceImage, setSourceImage] = useState<ImageData | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
    const [isKeySelected, setIsKeySelected] = useState<boolean>(false);
    const [currentLoadingMessage, setCurrentLoadingMessage] = useState(loadingMessages[0]);

    const messageIntervalRef = useRef<number | null>(null);

    useEffect(() => {
        const checkKey = async () => {
            if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
                setIsKeySelected(true);
            }
        };
        checkKey();
    }, []);

    useEffect(() => {
        if (isLoading) {
            messageIntervalRef.current = window.setInterval(() => {
                setCurrentLoadingMessage(prev => {
                    const currentIndex = loadingMessages.indexOf(prev);
                    const nextIndex = (currentIndex + 1) % loadingMessages.length;
                    return loadingMessages[nextIndex];
                });
            }, 4000);
        } else {
            if (messageIntervalRef.current) {
                clearInterval(messageIntervalRef.current);
            }
            setCurrentLoadingMessage(loadingMessages[0]);
        }
        return () => {
            if (messageIntervalRef.current) {
                clearInterval(messageIntervalRef.current);
            }
        };
    }, [isLoading]);
    
    const handleSelectKey = async () => {
        await window.aistudio.openSelectKey();
        // Assume success to avoid race condition and allow user to proceed.
        setIsKeySelected(true);
    };

    const handleImageSelect = (base64: string, mimeType: string) => {
        setSourceImage({ base64, mimeType });
        setGeneratedVideoUrl(null);
        setError(null);
    };

    const handleGenerate = useCallback(async () => {
        if (!sourceImage) {
            setError('Please upload an image.');
            return;
        }
        if (!prompt) {
            setError('Please enter a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedVideoUrl(null);
        try {
            const videoUrl = await generateVideoFromImage(sourceImage.base64, sourceImage.mimeType, prompt);
            setGeneratedVideoUrl(videoUrl);
        } catch (err: any) {
            if (err.message?.includes('Requested entity was not found')) {
                setError('API Key error. Please re-select your API key.');
                setIsKeySelected(false);
            } else {
                 setError(`Failed to generate video: ${err.message}`);
            }
        } finally {
            setIsLoading(false);
        }
    }, [sourceImage, prompt]);

    if (!isKeySelected) {
        return (
            <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-md text-center">
                <h3 className="text-xl font-bold mb-2">API Key Required for Video Generation</h3>
                <p className="text-gray-300 mb-4">The Veo model requires you to select an API key. This helps manage resources and billing.</p>
                <p className="text-sm text-gray-400 mb-4">For more information on billing, please visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline">ai.google.dev/gemini-api/docs/billing</a>.</p>
                <button
                    onClick={handleSelectKey}
                    className="bg-teal-600 text-white font-bold py-2 px-6 rounded-md hover:bg-teal-700 transition-colors duration-300"
                >
                    Select API Key
                </button>
            </div>
        );
    }

    return (
        <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-md">
            <div className="flex flex-col gap-4">
                <ImageUpload onImageSelect={handleImageSelect} promptText="Upload starting image for video"/>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., The scene comes to life, a gentle breeze rustles the leaves..."
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none transition-colors duration-300 h-24 resize-none"
                    disabled={isLoading}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !prompt || !sourceImage}
                    className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-md hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    {isLoading ? 'Generating Video...' : 'Generate Video'}
                </button>
            </div>

            {error && <p className="text-red-500 text-center mt-4">{error}</p>}

            <div className="mt-6 min-h-[300px] w-full aspect-video flex items-center justify-center bg-gray-900/50 rounded-lg">
                {isLoading && <LoadingSpinner message={currentLoadingMessage} />}
                {generatedVideoUrl && (
                    <video src={generatedVideoUrl} controls autoPlay loop className="max-w-full max-h-[512px] object-contain rounded-md" />
                )}
            </div>
        </div>
    );
};

export default ImageToVideoGenerator;
