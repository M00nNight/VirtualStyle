import React, { useState, useCallback } from 'react';
import { Outfit, UploadedFile } from './types';
import { fileToUploadedFile } from './utils/fileUtils';
import { generateOutfits, editImage } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import SparklesIcon from './components/icons/SparklesIcon';
import OutfitCard from './components/OutfitCard';


const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [amazonAffiliateTag, setAmazonAffiliateTag] = useState<string>('');

  const handleImageUpload = useCallback(async (file: File) => {
    setIsLoading(true);
    setLoadingMessage('Preparing your image...');
    setError(null);
    setOutfits([]);
    try {
      const processedFile = await fileToUploadedFile(file);
      setUploadedFile(processedFile);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred during file processing.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, []);
  
  const handleGenerateOutfits = async () => {
    if (!uploadedFile) return;
    setIsLoading(true);
    setLoadingMessage('Styling your outfits & finding items...');
    setError(null);
    setOutfits([]);
    try {
      const generated = await generateOutfits(uploadedFile.base64, uploadedFile.mimeType, amazonAffiliateTag);
      setOutfits(generated);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to generate outfits.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleEditImage = async () => {
    if (!uploadedFile || !editPrompt.trim()) return;
    setIsLoading(true);
    setLoadingMessage('Applying your edit...');
    setError(null);
    setOutfits([]);
    try {
        const { base64, mimeType } = await editImage(uploadedFile.base64, uploadedFile.mimeType, editPrompt);
        setUploadedFile(prev => prev ? { ...prev, base64, mimeType } : null);
        setEditPrompt('');
    } catch(e) {
        setError(e instanceof Error ? e.message : 'Failed to edit the image.');
    } finally {
        setIsLoading(false);
        setLoadingMessage('');
    }
  }

  const handleClear = () => {
    setUploadedFile(null);
    setOutfits([]);
    setError(null);
    setIsLoading(false);
    setEditPrompt('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {!uploadedFile && !isLoading && (
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Start by Uploading an Item</h2>
            <p className="max-w-2xl mx-auto text-gray-600 mb-8">
              Choose a single clothing item you're struggling to style. Our AI will create three unique looks for you.
            </p>
            <ImageUploader onImageUpload={handleImageUpload} isLoading={isLoading} />
          </div>
        )}

        {isLoading && !uploadedFile && <Loader message={loadingMessage} />}

        {uploadedFile && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col items-center">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">Your Item</h3>
                <img
                  src={`data:${uploadedFile.mimeType};base64,${uploadedFile.base64}`}
                  alt={uploadedFile.name}
                  className="rounded-xl shadow-lg max-w-sm w-full object-contain"
                />
                 <button
                    onClick={handleClear}
                    className="mt-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    Upload New Item
                  </button>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Outfit Generator</h3>
                  <p className="text-gray-600 mb-4">Let our AI create three distinct looks for your item: Casual, Business, and Night Out.</p>
                  
                  <div className="mb-4">
                    <label htmlFor="affiliate-tag" className="block text-sm font-medium text-gray-700 mb-1">
                        Amazon Affiliate Tag (Optional)
                    </label>
                    <input
                        type="text"
                        id="affiliate-tag"
                        value={amazonAffiliateTag}
                        onChange={(e) => setAmazonAffiliateTag(e.target.value)}
                        placeholder="your-tag-20"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition"
                        disabled={isLoading}
                    />
                  </div>

                  <button
                    onClick={handleGenerateOutfits}
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Generate 3 Looks
                  </button>
                </div>

                <div className="border-t border-gray-200 pt-8">
                   <h3 className="text-2xl font-bold text-gray-800 mb-2">Quick Edit</h3>
                   <p className="text-gray-600 mb-4">Describe a change you'd like to make to your item's image.</p>
                   <textarea
                        value={editPrompt}
                        onChange={(e) => setEditPrompt(e.target.value)}
                        placeholder="e.g., 'Make the background white' or 'Add a retro filter'"
                        rows={2}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 transition"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleEditImage}
                        disabled={isLoading || !editPrompt.trim()}
                        className="mt-4 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-300 disabled:cursor-not-allowed transition-colors"
                    >
                        Apply Edit
                    </button>
                </div>
              </div>
            </div>
            
            <div className="results-section">
                {error && <div className="text-center p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}
                
                {isLoading && loadingMessage && <Loader message={loadingMessage} />}

                {outfits.length > 0 && (
                <div className="text-center space-y-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">Your Generated Outfits</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {outfits.map((outfit) => (
                        <OutfitCard key={outfit.type} outfit={outfit} />
                    ))}
                    </div>
                </div>
                )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;