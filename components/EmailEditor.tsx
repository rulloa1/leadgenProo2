
import React, { useState } from 'react';
import { Lead } from '../types';
import { ChevronLeft, Send, Copy, Mail, Check, Loader2 } from 'lucide-react';

interface EmailEditorProps {
  lead: Lead;
  onSend: () => void;
  onBack: () => void;
}

const EmailEditor: React.FC<EmailEditorProps> = ({ lead, onSend, onBack }) => {
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [body, setBody] = useState(lead.outreachEmail || '');
  const subject = `New website draft for ${lead.businessName} - feedback?`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleActualSend = () => {
    setIsSending(true);
    
    // Construct the mailto link
    const mailtoLink = `mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open the user's default email client
    window.location.href = mailtoLink;

    // Small delay to simulate processing before updating status
    setTimeout(() => {
      onSend();
      setIsSending(false);
    }, 1000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-10 duration-500">
      <div className="bg-white border border-gray-200 rounded-3xl shadow-xl mb-8 overflow-hidden">
        <div className="px-8 py-5 bg-slate-50 border-b border-gray-200 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-base font-bold text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <ChevronLeft size={20} />
            Back to Dashboard
          </button>
          <div className="flex items-center gap-3 text-lg font-black text-slate-900">
            <Mail size={24} className="text-indigo-600" />
            Personalized Outreach Draft
          </div>
          <div className="w-10"></div>
        </div>

        <div className="p-10 space-y-6">
          <div className="grid grid-cols-12 gap-6 items-center border-b border-slate-100 pb-5">
            <div className="col-span-2 text-sm font-black text-slate-400 uppercase tracking-widest">Recipient</div>
            <div className="col-span-10 text-lg font-bold text-slate-900">{lead.contactName} <span className="text-slate-400 font-medium ml-2">({lead.email})</span></div>
          </div>
          <div className="grid grid-cols-12 gap-6 items-center border-b border-slate-100 pb-5">
            <div className="col-span-2 text-sm font-black text-slate-400 uppercase tracking-widest">Subject</div>
            <div className="col-span-10 text-lg font-bold text-slate-900">
              {subject}
            </div>
          </div>
          
          <div className="mt-8">
            <textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full h-[500px] p-8 bg-slate-50 border border-slate-200 rounded-2xl text-lg leading-relaxed text-slate-800 font-medium focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all shadow-inner"
              placeholder="Email body..."
            />
          </div>
        </div>

        <div className="px-8 py-6 bg-slate-50 border-t border-gray-200 flex items-center justify-end gap-5">
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-3 px-6 py-3 text-base font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:shadow-md rounded-xl transition-all"
          >
            {copied ? <Check size={20} className="text-emerald-600" /> : <Copy size={20} className="text-slate-400" />}
            {copied ? 'Copied to Clipboard' : 'Copy Draft'}
          </button>
          <button 
            onClick={handleActualSend}
            disabled={isSending}
            className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 disabled:opacity-50"
          >
            {isSending ? (
              <>Opening Email Client <Loader2 size={20} className="animate-spin" /></>
            ) : (
              <>Send Outreach Now <Send size={20} /></>
            )}
          </button>
        </div>
      </div>
      
      <div className="p-8 bg-indigo-900 text-white rounded-3xl flex gap-6 shadow-2xl border-4 border-indigo-700/50">
        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-inner">
          <Mail size={32} />
        </div>
        <div className="flex-1">
          <h4 className="font-black text-indigo-200 mb-2 text-sm uppercase tracking-[0.2em]">Strategy Insight</h4>
          <p className="text-lg text-white font-medium leading-relaxed">
            Cold emails containing a <strong>live personalized visual demo</strong> typically see a 
            <span className="text-yellow-400 font-black ml-1">350% increase in clicks</span> compared to text-only pitches. 
            The draft above focuses on value-first collaboration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailEditor;
