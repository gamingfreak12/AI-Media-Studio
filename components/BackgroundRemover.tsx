
import React, { useState, useCallback } from 'react';
import { removeBackground } from '../services/geminiService';
import ImageUpload from './common/ImageUpload';
import LoadingSpinner from './common/LoadingSpinner';

interface ImageData {
    base64: string;
    mimeType: string;
}

const BackgroundRemover: React.FC = () => {
    const [sourceImage, setSourceImage] = useState<ImageData | null>(null);
    const [processedImage, setProcessedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = (base64: string, mimeType: string) => {
        setSourceImage({ base64, mimeType });
        setProcessedImage(null);
        setError(null);
    };

    const handleRemoveBackground = useCallback(async () => {
        if (!sourceImage) {
            setError('Please upload an image first.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setProcessedImage(null);
        try {
            const resultUrl = await removeBackground(sourceImage.base64, sourceImage.mimeType);
            setProcessedImage(resultUrl);
        } catch (err: any) {
            setError(`Failed to remove background: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    }, [sourceImage]);

    return (
        <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-md">
            <div className="flex flex-col items-center gap-4">
                <ImageUpload onImageSelect={handleImageSelect} promptText="Upload image to remove background"/>
                <button
                    onClick={handleRemoveBackground}
                    disabled={isLoading || !sourceImage}
                    className="w-full sm:w-auto bg-teal-600 text-white font-bold py-3 px-8 rounded-md hover:bg-teal-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    {isLoading ? 'Processing...' : 'Remove Background'}
                </button>
            </div>

            {error && <p className="text-red-500 text-center mt-4">{error}</p>}
            
            <div className="mt-6">
                {isLoading && <LoadingSpinner message="Analyzing pixels and removing background..." />}
                {processedImage && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="text-center">
                            <h3 className="font-semibold mb-2 text-gray-300">Original</h3>
                            <div className="bg-gray-900/50 rounded-lg p-2">
                                <img src={`data:${sourceImage?.mimeType};base64,${sourceImage?.base64}`} alt="Original" className="w-full h-auto object-contain rounded-md" />
                            </div>
                        </div>
                        <div className="text-center">
                            <h3 className="font-semibold mb-2 text-gray-300">Background Removed</h3>
                            <div className="bg-gray-900/50 rounded-lg p-2" style={{ backgroundImage: 'repeating-conic-gradient(#808080 0% 25%, transparent 0% 50%)', backgroundSize: '16px 16px' }}>
                                <img src={processedImage} alt="Background Removed" className="w-full h-auto object-contain rounded-md" />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BackgroundRemover;
