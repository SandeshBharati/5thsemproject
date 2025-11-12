import React, { useState } from 'react';
import { Page, Campaign, CampaignCategory, UserRole, CampaignStatus, GroundingChunk } from '../types';
import { GoogleGenAI } from "@google/genai";

interface CreateCampaignProps {
  navigate: (page: Page) => void;
  addCampaign: (campaign: Campaign) => void;
}

const CreateCampaign: React.FC<CreateCampaignProps> = ({ navigate, addCampaign }) => {
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState<CampaignCategory>(CampaignCategory.COMMUNITY);
  const [description, setDescription] = useState('');
  const [story, setStory] = useState('');

  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState('');
  const [generatedStory, setGeneratedStory] = useState('');
  const [groundingSources, setGroundingSources] = useState<GroundingChunk[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCampaign: Campaign = {
      id: new Date().toISOString(),
      title,
      description,
      story,
      goalAmount: Number(goal),
      currentAmount: 0,
      creatorName: 'New Creator',
      creatorType: UserRole.INDIVIDUAL,
      endDate,
      imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
      category,
      verified: false,
      status: CampaignStatus.PENDING,
    };
    addCampaign(newCampaign);
  };

  const handleGenerateStory = async () => {
    if (!aiPrompt) {
        setAiError("Please enter a prompt for the AI assistant.");
        return;
    }
    setIsGenerating(true);
    setAiError(null);
    setGeneratedStory('');
    setGroundingSources([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a helpful assistant for a crowdfunding platform. A user wants to create a campaign. Based on their request, write a compelling and emotional story for their campaign that is around 150-200 words. Here is their request: "${aiPrompt}"`,
        config: {
          tools: [{googleSearch: {}}],
        },
      });

      setGeneratedStory(response.text);
      if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
        setGroundingSources(response.candidates[0].groundingMetadata.groundingChunks);
      }

    } catch (error) {
      console.error("Error generating story:", error);
      setAiError("Sorry, something went wrong while generating the story. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const useGeneratedStory = () => {
    setStory(generatedStory);
    setGeneratedStory('');
    setGroundingSources([]);
    setAiPrompt('');
  };
  
  return (
    <div className="max-w-4xl mx-auto bg-surface p-8 rounded-2xl shadow-xl">
      <h1 className="text-4xl font-extrabold text-primary mb-2">Launch Your Campaign</h1>
      <p className="text-lg text-text mb-8">Tell your story and start raising funds for your cause.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-1">Campaign Title</label>
          <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Laptops for Local Students" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label htmlFor="goal" className="block text-sm font-bold text-gray-700 mb-1">Funding Goal ($)</label>
              <input type="number" id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="5000" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-bold text-gray-700 mb-1">End Date</label>
              <input type="date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
            </div>
        </div>
        
         <div>
          <label htmlFor="category" className="block text-sm font-bold text-gray-700 mb-1">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value as CampaignCategory)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary bg-white" required>
            {Object.values(CampaignCategory).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-1">Short Description</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="A brief summary of your campaign." className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
        </div>
        
        {/* AI Assistant Section */}
        <div className="space-y-4 rounded-lg border border-primary-light p-6 bg-sky-50">
            <h3 className="text-xl font-bold text-primary flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                AI Story Assistant
            </h3>
            <p className="text-sm text-text">Need help writing your story? Describe what your campaign is about, and our AI will help you craft a compelling narrative using up-to-date information from Google Search.</p>
            <div>
                <label htmlFor="ai-prompt" className="block text-sm font-bold text-gray-700 mb-1">What is your campaign about?</label>
                <textarea 
                    id="ai-prompt"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={2}
                    placeholder="e.g., A community garden to grow fresh food for local families in the downtown area."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                />
            </div>
            <button type="button" onClick={handleGenerateStory} disabled={isGenerating} className="w-full flex justify-center items-center bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {isGenerating && <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                {isGenerating ? 'Generating...' : 'Generate Story with AI'}
            </button>
            {aiError && <p className="text-sm text-red-600 mt-2">{aiError}</p>}
            
            {generatedStory && (
                <div className="mt-4 p-4 bg-white rounded-md border border-gray-200 space-y-4">
                    <div>
                        <h4 className="font-semibold text-text">Generated Story:</h4>
                        <p className="text-gray-700 whitespace-pre-wrap mt-1">{generatedStory}</p>
                    </div>
                    {groundingSources.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase">Sources from Google Search:</h4>
                            <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                                {groundingSources.map((source, index) => (
                                    <li key={index}>
                                        <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{source.web.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <button type="button" onClick={useGeneratedStory} className="text-sm font-semibold bg-secondary hover:bg-secondary-dark text-white py-1.5 px-4 rounded-md transition-colors">
                        Use This Story
                    </button>
                </div>
            )}
        </div>
        
        <div>
          <label htmlFor="story" className="block text-sm font-bold text-gray-700 mb-1">Full Story</label>
          <textarea id="story" value={story} onChange={(e) => setStory(e.target.value)} rows={6} placeholder="Tell potential donors more about your project. Why is it important?" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
        </div>
        
        <div>
          <label htmlFor="image" className="block text-sm font-bold text-gray-700 mb-1">Campaign Image</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-8 rounded-full text-lg shadow-xl transform transition-transform duration-200 hover:scale-105">
            Submit for Review
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCampaign;