
import React, { useState, useCallback, useMemo, useRef } from 'react';
import { Lead, LeadStatus, WorkflowConfig, RefinementOptions } from './types';
import { generateLeads, generateLeadWebsite, generateOutreachEmail, refineLeadWebsite } from './services/geminiService';
import { saveLeadToAirtable, updateLeadInAirtable } from './services/airtableService';
import { REAL_ESTATE_PREMIUM } from './services/templates';
import LeadTable from './components/LeadTable';
import WebsitePreview from './components/WebsitePreview';
import EmailEditor from './components/EmailEditor';
import AddLeadModal from './components/AddLeadModal';
import { 
  Users, 
  Settings, 
  Play, 
  LayoutDashboard,
  Search,
  Loader2,
  Palette,
  FileCode,
  Upload,
  CheckCircle2,
  XCircle,
  CreditCard,
  Database,
  Sparkles,
  Home,
  Plus,
  Clock,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [config, setConfig] = useState<WorkflowConfig>({
    industry: 'Real Estate Brokers',
    location: 'Miami, FL',
    leadLimit: 5,
    theme: 'Elegant',
    stripeLink: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [viewMode, setViewMode] = useState<'dashboard' | 'preview' | 'email'>('dashboard');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const runWorkflow = async () => {
    setIsProcessing(true);
    setCurrentStep('Searching for businesses without websites...');
    try {
      const newLeads = await generateLeads(config);
      
      const leadsWithAirtable = await Promise.all(newLeads.map(async (lead) => {
        const airtableId = await saveLeadToAirtable(lead);
        return { ...lead, airtableId };
      }));

      setLeads(prev => [...leadsWithAirtable, ...prev]);
      setCurrentStep(null);
    } catch (error) {
      console.error(error);
      alert('Error searching for real leads. This might be due to API limits or search errors.');
    } finally {
      setIsProcessing(false);
      setCurrentStep(null);
    }
  };

  const runFollowUpAutomation = async () => {
    setIsProcessing(true);
    setCurrentStep('Scanning for leads needing follow-up (3+ days)...');
    
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - (3 * 24 * 60 * 60 * 1000));
    
    const leadsToUpdate = leads.filter(l => 
      l.status === LeadStatus.EMAIL_SENT && 
      l.emailSentDate && 
      new Date(l.emailSentDate) < threeDaysAgo
    );

    if (leadsToUpdate.length === 0) {
      alert("No leads found that require follow-up at this time.");
      setIsProcessing(false);
      setCurrentStep(null);
      return;
    }

    try {
      const updatedLeads = await Promise.all(leadsToUpdate.map(async (l) => {
        const updated = { ...l, status: LeadStatus.FOLLOW_UP };
        await updateLeadInAirtable(updated);
        return updated;
      }));

      setLeads(prev => prev.map(l => {
        const updated = updatedLeads.find(ul => ul.id === l.id);
        return updated || l;
      }));
      
      alert(`Success: ${updatedLeads.length} leads moved to Follow Up status.`);
    } catch (error) {
      console.error("Automation error:", error);
    } finally {
      setIsProcessing(false);
      setCurrentStep(null);
    }
  };

  const handleManualAdd = async (manualData: Partial<Lead>) => {
    const newLead: Lead = {
      ...manualData,
      id: `manual-${Date.now()}`,
      status: LeadStatus.NEW,
      location: `${manualData.city}, ${manualData.state}`,
      dateAdded: new Date().toISOString().split('T')[0],
      website: 'None',
      theme: config.theme,
    } as Lead;

    const airtableId = await saveLeadToAirtable(newLead);
    const leadWithId = { ...newLead, airtableId };
    
    setLeads(prev => [leadWithId, ...prev]);
  };

  const processLead = async (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    setIsProcessing(true);
    setCurrentStep(`Building personalized site for ${lead.businessName}...`);
    
    try {
      const html = await generateLeadWebsite(lead, config.customTemplate);
      const email = await generateOutreachEmail(lead, `https://demo-${lead.id}.netlify.app`, config.stripeLink);
      
      const updatedLeadData = { 
        ...lead, 
        status: LeadStatus.WEBSITE_GENERATED, 
        generatedHtml: html, 
        outreachEmail: email 
      };

      await updateLeadInAirtable(updatedLeadData);
      
      setLeads(prev => prev.map(l => l.id === leadId ? updatedLeadData : l));
      setCurrentStep(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRefine = async (options: RefinementOptions) => {
    if (!selectedLead || !selectedLead.generatedHtml) return;
    
    setIsProcessing(true);
    setCurrentStep(`Refining ${selectedLead.businessName}...`);
    
    try {
      const newHtml = await refineLeadWebsite(selectedLead, selectedLead.generatedHtml, options);
      const updatedLead = { ...selectedLead, generatedHtml: newHtml, primaryColor: options.primaryColor };
      
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? updatedLead : l));
      setSelectedLead(updatedLead);
      setCurrentStep(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        setConfig(prev => ({ ...prev, customTemplate: text }));
      };
      reader.readAsText(file);
    }
  };

  const markEmailSent = async (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    const updatedLead = { 
      ...lead, 
      status: LeadStatus.EMAIL_SENT,
      emailSentDate: new Date().toISOString() 
    };
    await updateLeadInAirtable(updatedLead);

    setLeads(prev => prev.map(l => l.id === leadId ? updatedLead : l));
    setViewMode('dashboard');
  };

  const markFollowUp = async (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    const updatedLead = { ...lead, status: LeadStatus.FOLLOW_UP };
    await updateLeadInAirtable(updatedLead);

    setLeads(prev => prev.map(l => l.id === leadId ? updatedLead : l));
  };

  const stats = useMemo(() => ({
    total: leads.length,
    websites: leads.filter(l => l.status !== LeadStatus.NEW).length,
    sent: leads.filter(l => l.status === LeadStatus.EMAIL_SENT).length,
    followUps: leads.filter(l => l.status === LeadStatus.FOLLOW_UP).length,
    needsFollowUp: leads.filter(l => {
      if (l.status !== LeadStatus.EMAIL_SENT || !l.emailSentDate) return false;
      const threeDaysAgo = new Date(Date.now() - (3 * 24 * 60 * 60 * 1000));
      return new Date(l.emailSentDate) < threeDaysAgo;
    }).length
  }), [leads]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <LayoutDashboard size={22} />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">LeadGen <span className="text-indigo-600">Pro</span></h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 text-indigo-600 border-2 border-indigo-100 hover:bg-indigo-50 font-bold px-4 py-2.5 rounded-xl transition-all"
          >
            <Plus size={18} />
            Add Manually
          </button>
          <a 
            href="https://airtable.com/appj7ICikrX56RQCA/pagavnsZ7WB6Jk1oP" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold px-4 py-2 rounded-xl transition-all"
          >
            <Database size={18} />
            View Airtable
          </a>
          <button 
            onClick={runWorkflow}
            disabled={isProcessing}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-indigo-100 disabled:opacity-50"
          >
            {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
            Search Real Leads
          </button>
        </div>
      </nav>

      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {currentStep && (
          <div className="mb-6 animate-in slide-in-from-top fade-in duration-300">
            <div className="bg-indigo-700 border border-indigo-500 rounded-2xl p-5 flex items-center justify-between shadow-xl text-white">
              <div className="flex items-center gap-4">
                <Loader2 size={24} className="animate-spin" />
                <p className="font-bold text-lg">{currentStep}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {viewMode === 'dashboard' && (
            <div className="lg:col-span-1 space-y-6">
              <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold text-lg">
                  <Settings size={20} className="text-indigo-600" />
                  <h2>Target Market</h2>
                </div>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Industry</label>
                    <input 
                      type="text" 
                      value={config.industry}
                      onChange={(e) => setConfig({...config, industry: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-gray-300 rounded-xl text-base font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Location</label>
                    <input 
                      type="text" 
                      value={config.location}
                      onChange={(e) => setConfig({...config, location: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-gray-300 rounded-xl text-base font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900"
                    />
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold text-lg">
                  <Sparkles size={20} className="text-indigo-600" />
                  <h2>Pro Templates</h2>
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      setConfig(prev => ({ 
                        ...prev, 
                        industry: 'Luxury Real Estate', 
                        theme: 'Elegant',
                        customTemplate: REAL_ESTATE_PREMIUM 
                      }));
                    }}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                      config.customTemplate === REAL_ESTATE_PREMIUM 
                        ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-100' 
                        : 'bg-white border-slate-100 hover:border-indigo-300'
                    }`}
                  >
                    <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
                      <Home size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-slate-900 tracking-tight">Luxury Real Estate</p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Glassmorphism Pro</p>
                    </div>
                  </button>
                  <div className="p-4 border border-dashed border-slate-200 rounded-xl opacity-50 grayscale cursor-not-allowed">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">More coming soon</p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold text-lg">
                  <Zap size={20} className="text-indigo-600" />
                  <h2>Automations</h2>
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={runFollowUpAutomation}
                    disabled={isProcessing}
                    className="w-full group flex flex-col gap-1 p-4 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50/30 transition-all text-left disabled:opacity-50"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-black text-slate-900">Follow-up Check</span>
                      <Clock size={16} className="text-indigo-400 group-hover:text-indigo-600" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase leading-tight">Flags leads with no response after 72h</p>
                    {stats.needsFollowUp > 0 && (
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-black">
                        {stats.needsFollowUp} Pending
                      </div>
                    )}
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold text-lg">
                  <FileCode size={20} className="text-indigo-600" />
                  <h2>Custom Code</h2>
                </div>
                <div className="space-y-4">
                  <input 
                    type="file" 
                    accept=".html" 
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                  />
                  {!config.customTemplate ? (
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center hover:border-indigo-500 hover:bg-slate-50 transition-all group"
                    >
                      <Upload size={32} className="text-slate-400 group-hover:text-indigo-500 mb-3" />
                      <span className="text-sm font-bold text-slate-500 group-hover:text-indigo-600 uppercase tracking-wider">Upload Own HTML</span>
                    </button>
                  ) : (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">Template Active</span>
                        <button onClick={() => setConfig(prev => ({ ...prev, customTemplate: undefined }))} className="p-1 hover:bg-emerald-100 rounded">
                          <XCircle size={18} className="text-emerald-500 hover:text-emerald-700" />
                        </button>
                      </div>
                      <p className="text-xs text-emerald-800 font-mono truncate">{config.customTemplate.substring(0, 50)}...</p>
                    </div>
                  )}
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold text-lg">
                  <Palette size={20} className="text-indigo-600" />
                  <h2>Dashboard Stats</h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Live Leads</p>
                      <p className="text-4xl font-black text-indigo-900 tracking-tighter">{stats.total}</p>
                    </div>
                    <Users size={32} className="text-indigo-200" />
                  </div>
                </div>
              </section>
            </div>
          )}

          <div className={viewMode === 'dashboard' ? 'lg:col-span-3' : 'lg:col-span-4'}>
            {viewMode === 'dashboard' && (
              <LeadTable 
                leads={leads} 
                onProcess={processLead} 
                onPreview={(l) => { setSelectedLead(l); setViewMode('preview'); }}
                onEmail={(l) => { setSelectedLead(l); setViewMode('email'); }}
                onFollowUp={markFollowUp}
              />
            )}
            
            {viewMode === 'preview' && selectedLead && (
              <WebsitePreview 
                html={selectedLead.generatedHtml || ''} 
                lead={selectedLead}
                onBack={() => setViewMode('dashboard')}
                onRefine={handleRefine}
                isProcessing={isProcessing}
              />
            )}

            {viewMode === 'email' && selectedLead && (
              <EmailEditor 
                lead={selectedLead} 
                onSend={() => markEmailSent(selectedLead.id)}
                onBack={() => setViewMode('dashboard')} 
              />
            )}
          </div>
        </div>
      </main>

      <AddLeadModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleManualAdd}
        config={config}
      />
    </div>
  );
};

export default App;
