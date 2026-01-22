
import React, { useState } from 'react';
import { Lead, RefinementOptions, SiteTone } from '../types';
import { 
  ChevronLeft, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Settings2, 
  Wand2, 
  Check,
  RefreshCw,
  Eye
} from 'lucide-react';

interface WebsitePreviewProps {
  html: string;
  lead: Lead;
  onBack: () => void;
  onRefine: (options: RefinementOptions) => void;
  isProcessing: boolean;
}

const WebsitePreview: React.FC<WebsitePreviewProps> = ({ html, lead, onBack, onRefine, isProcessing }) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showEditor, setShowEditor] = useState(false);
  const [refinements, setRefinements] = useState<RefinementOptions>({
    tone: 'Professional',
    primaryColor: lead.primaryColor || '#4f46e5',
    customInstructions: ''
  });

  const containerWidth = {
    desktop: 'w-full',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]'
  };

  return (
    <div className="flex gap-8 animate-in fade-in duration-500">
      {/* Refinement Sidebar */}
      {showEditor && (
        <div className="w-96 shrink-0 bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[800px] animate-in slide-in-from-left-4 sticky top-24">
          <div className="p-6 bg-indigo-700 text-white flex items-center justify-between shadow-lg">
            <h3 className="text-lg font-black flex items-center gap-3 uppercase tracking-wider">
              <Wand2 size={24} />
              Refine Design
            </h3>
            <button onClick={() => setShowEditor(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
              <ChevronLeft size={24} />
            </button>
          </div>
          
          <div className="p-8 flex-1 overflow-y-auto space-y-8 bg-white">
            <div>
              <label className="block text-sm font-black text-slate-800 mb-4 uppercase tracking-widest">Brand Tone</label>
              <div className="grid grid-cols-2 gap-3">
                {(['Professional', 'Friendly', 'Urgent', 'Luxurious'] as SiteTone[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setRefinements({...refinements, tone: t})}
                    className={`px-4 py-3 rounded-xl text-sm font-bold transition-all border-2 ${
                      refinements.tone === t 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-indigo-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-slate-800 mb-4 uppercase tracking-widest">Brand Color</label>
              <div className="flex items-center gap-5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <input 
                  type="color" 
                  value={refinements.primaryColor}
                  onChange={(e) => setRefinements({...refinements, primaryColor: e.target.value})}
                  className="w-14 h-14 rounded-xl border-none cursor-pointer shadow-md overflow-hidden"
                />
                <span className="text-lg font-black text-slate-900 font-mono uppercase tracking-tighter">{refinements.primaryColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-slate-800 mb-4 uppercase tracking-widest">AI Instructions</label>
              <textarea 
                placeholder="e.g., Change the hero image to something more cozy, add a pricing grid..."
                value={refinements.customInstructions}
                onChange={(e) => setRefinements({...refinements, customInstructions: e.target.value})}
                className="w-full h-40 p-5 bg-slate-50 border-2 border-slate-200 rounded-2xl text-base font-medium text-slate-800 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 focus:outline-none resize-none transition-all"
              />
            </div>
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <button 
              onClick={() => onRefine(refinements)}
              disabled={isProcessing}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 active:scale-95"
            >
              {isProcessing ? <RefreshCw size={24} className="animate-spin" /> : <RefreshCw size={24} />}
              Re-Generate
            </button>
          </div>
        </div>
      )}

      {/* Preview Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-white border border-gray-200 rounded-3xl shadow-2xl mb-8 overflow-hidden">
          <div className="px-8 py-5 flex items-center justify-between border-b border-gray-200 bg-slate-50">
            <div className="flex items-center gap-6">
              <button 
                onClick={onBack}
                className="p-3 bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-300 rounded-2xl transition-all shadow-sm"
              >
                <ChevronLeft size={24} />
              </button>
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">{lead.businessName}</h2>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Demo Preview</p>
              </div>
            </div>
            
            <div className="flex bg-slate-200/50 rounded-2xl p-1.5 shadow-inner gap-1">
              <button onClick={() => setDevice('desktop')} className={`p-2.5 rounded-xl transition-all ${device === 'desktop' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}>
                <Monitor size={22} />
              </button>
              <button onClick={() => setDevice('tablet')} className={`p-2.5 rounded-xl transition-all ${device === 'tablet' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}>
                <Tablet size={22} />
              </button>
              <button onClick={() => setDevice('mobile')} className={`p-2.5 rounded-xl transition-all ${device === 'mobile' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}>
                <Smartphone size={22} />
              </button>
            </div>

            <button 
              onClick={() => setShowEditor(!showEditor)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl text-base font-black transition-all border-2 ${
                showEditor 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-indigo-500'
              }`}
            >
              <Settings2 size={20} />
              {showEditor ? 'Finish Editing' : 'Customize Template'}
            </button>
          </div>
          
          <div className="p-8 bg-slate-200 flex justify-center min-h-[700px] relative">
            {isProcessing && (
              <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300">
                <div className="flex flex-col items-center gap-6 bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100">
                  <div className="w-20 h-20 border-8 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-xl shadow-indigo-100" />
                  <div className="text-center">
                    <p className="text-2xl font-black text-slate-900 tracking-tighter mb-2 animate-pulse">Designing your vision...</p>
                    <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Gemini is writing production code</p>
                  </div>
                </div>
              </div>
            )}
            <div className={`${containerWidth[device]} h-[800px] border shadow-2xl rounded-3xl overflow-hidden transition-all duration-700 bg-white border-white scale-[0.98]`}>
              <iframe 
                srcDoc={html} 
                className="w-full h-full border-none" 
                title="Personalized Website Preview"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsitePreview;
