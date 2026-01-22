
import React from 'react';
import { Lead, LeadStatus } from '../types';
import { Globe, Mail, ExternalLink, Play, CheckCircle, Info, Clock, Database } from 'lucide-react';

interface LeadTableProps {
  leads: Lead[];
  onProcess: (id: string) => void;
  onPreview: (lead: Lead) => void;
  onEmail: (lead: Lead) => void;
  onFollowUp: (id: string) => void;
}

const LeadTable: React.FC<LeadTableProps> = ({ leads, onProcess, onPreview, onEmail, onFollowUp }) => {
  if (leads.length === 0) {
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-3xl p-20 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <Play size={40} className="ml-1" />
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-3">No leads yet</h3>
        <p className="text-slate-600 text-lg max-w-sm mb-10 leading-relaxed">Search for real businesses to start building personalized high-converting demos.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-gray-200">
            <tr>
              <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">Business & Source</th>
              <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">Contact Details</th>
              <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">Status</th>
              <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-indigo-50/30 transition-colors">
                <td className="px-8 py-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-lg font-bold text-slate-900 leading-tight">{lead.businessName}</div>
                      {lead.airtableId && (
                        <div className="text-emerald-500" title="Synced to Airtable">
                          <Database size={14} fill="currentColor" fillOpacity={0.2} />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {lead.website !== 'None' && lead.website !== '' ? (
                        <a 
                          href={lead.website.startsWith('http') ? lead.website : `https://${lead.website}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 decoration-2 underline-offset-4"
                        >
                          <Globe size={14} /> Current Site
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-slate-400 italic">No existing website</span>
                      )}
                      <div className="group relative flex items-center gap-2 cursor-help text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        <Info size={14} className="text-indigo-500" /> 
                        <span className="text-xs font-bold uppercase">Verified Data</span>
                        <div className="absolute left-0 bottom-full mb-3 w-56 bg-slate-900 text-white p-3 rounded-xl shadow-2xl text-xs leading-relaxed hidden group-hover:block z-50">
                          This business was discovered via live Google Search results for high accuracy.
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-base font-bold text-slate-800">{lead.contactName}</div>
                  <div className="flex flex-col gap-1 mt-2">
                    <div className="text-sm font-medium text-slate-600 flex items-center gap-2">
                      <Mail size={14} className="text-slate-400" /> {lead.email}
                    </div>
                    <div className="text-sm font-medium text-slate-600 flex items-center gap-2">
                      <ExternalLink size={14} className="text-slate-400" /> {lead.location}
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    lead.status === LeadStatus.NEW 
                      ? 'bg-blue-100 text-blue-800' 
                      : lead.status === LeadStatus.WEBSITE_GENERATED
                      ? 'bg-indigo-100 text-indigo-800'
                      : lead.status === LeadStatus.FOLLOW_UP
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {lead.status === LeadStatus.EMAIL_SENT && <CheckCircle size={14} />}
                    {lead.status === LeadStatus.FOLLOW_UP && <Clock size={14} />}
                    {lead.status}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    {lead.status === LeadStatus.NEW ? (
                      <button 
                        onClick={() => onProcess(lead.id)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl transition-all text-sm font-black shadow-lg shadow-indigo-100"
                        title="Generate Demo"
                      >
                        <Play size={16} fill="currentColor" /> Build Site
                      </button>
                    ) : (
                      <>
                        <button 
                          onClick={() => onPreview(lead)}
                          className="p-3 text-slate-700 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-xl transition-all shadow-sm"
                          title="Preview Site"
                        >
                          <Globe size={22} />
                        </button>
                        <button 
                          onClick={() => onEmail(lead)}
                          className="p-3 text-slate-700 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-xl transition-all shadow-sm"
                          title="View Outreach"
                        >
                          <Mail size={22} />
                        </button>
                        {lead.status === LeadStatus.EMAIL_SENT && (
                          <button 
                            onClick={() => onFollowUp(lead.id)}
                            className="p-3 text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-xl transition-all shadow-sm"
                            title="Mark for Follow Up"
                          >
                            <Clock size={22} />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadTable;
