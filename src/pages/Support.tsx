import React, { useState } from 'react';
import { HelpCircle, FileText, Send, PhoneCall, CheckCircle2, ChevronDown, ShieldAlert, ArrowRight, Download } from 'lucide-react';
import { supportFaqs } from '../data/knowledge';
import { products } from '../data/products';

interface SupportProps {
  initialSdsQuery?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const Support: React.FC<SupportProps> = ({ initialSdsQuery = '', onNavigate }) => {
  const [sdsSearch, setSdsSearch] = useState(initialSdsQuery);
  const [sdsResults, setSdsResults] = useState<typeof products>([]);
  const [hasSearchedSds, setHasSearchedSds] = useState(false);

  // FAQ Accordion toggles
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Product Compatibility');
  const [contactMessage, setContactMessage] = useState('');
  const [showFormSuccess, setShowFormSuccess] = useState(false);

  const handleSdsLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearchedSds(true);
    if (!sdsSearch.trim()) {
      setSdsResults([]);
      return;
    }
    const clean = sdsSearch.toLowerCase().trim();
    const matches = products.filter(p => 
      p.name.toLowerCase().includes(clean) ||
      p.catalogNumber.toLowerCase().includes(clean) ||
      p.casNumber?.toLowerCase().includes(clean)
    );
    setSdsResults(matches);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setShowFormSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Support & Services</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FAQ & SDS SEARCH (Col-span 8) */}
        <main className="lg:col-span-8 flex flex-col space-y-8">
          
          {/* FAQ section */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center space-x-2 border-b border-slate-100 pb-3 mb-4">
              <HelpCircle className="w-5.5 h-5.5 text-brand-600" />
              <span>Technical FAQ & Troubleshooting Guide</span>
            </h2>

            <div className="space-y-3 mt-4">
              {supportFaqs.map((faq, idx) => {
                const isExpanded = expandedFaq === idx;
                return (
                  <div key={idx} className="border border-slate-200 rounded overflow-hidden">
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                      className="w-full text-left p-4 font-bold text-xs bg-slate-50 text-slate-800 flex justify-between items-center focus:outline-none"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {isExpanded && (
                      <div className="p-4 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* SDS Database Search */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center space-x-2 border-b border-slate-100 pb-3 mb-4">
              <FileText className="w-5.5 h-5.5 text-brand-600" />
              <span>Regulatory SDS Document Search</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">Retrieve safety datasheets immediately using chemical name or catalog number.</p>

            <form onSubmit={handleSdsLookup} className="flex gap-3 mt-4 max-w-xl">
              <input
                type="text"
                placeholder="Enter chemical name, CAS, or Catalog SKU..."
                value={sdsSearch}
                onChange={(e) => setSdsSearch(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-6 py-2.5 rounded transition-all"
              >
                Search SDS
              </button>
            </form>

            {hasSearchedSds && (
              <div className="mt-6 border-t border-slate-100 pt-4">
                {sdsResults.length > 0 ? (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Matching SDS Sheets</h4>
                    {sdsResults.map(p => (
                      <div key={p.id} className="border border-slate-200 bg-slate-50/50 rounded p-3 flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-slate-850 block">{p.name}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Cat: {p.catalogNumber} • CAS: {p.casNumber || 'N/A'}</span>
                        </div>
                        <a
                          href={p.documents.sdsUrl}
                          className="bg-brand-650 hover:bg-brand-600 text-white font-semibold px-4 py-1.5 rounded flex items-center space-x-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-amber-50 text-amber-800 border border-amber-200 rounded p-4 text-xs flex items-center space-x-2">
                    <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                    <span>No SDS sheets match your search term. Review search criteria or contact technical support.</span>
                  </div>
                )}
              </div>
            )}
          </div>

        </main>

        {/* RIGHT COLUMN: CONTACT A SCIENTIST FORM (Col-span 4) */}
        <aside className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <h3 className="font-bold text-slate-850 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-4 flex items-center space-x-1.5">
              <PhoneCall className="w-4 h-4 text-brand-600" />
              <span>Contact an Application Scientist</span>
            </h3>
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
              Have specific experimental, pH, buffer limits, or bioprocessing bag compatibility questions? Get guidance directly from a PhD chemist.
            </p>

            {showFormSuccess ? (
              <div className="bg-emerald-50 border border-emerald-250 p-4 rounded text-xs text-emerald-800 flex flex-col items-center text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mb-2" />
                <span className="font-bold">Inquiry Sent Successfully</span>
                <p className="text-[10px] text-emerald-700 mt-1">Our cellular application lead will reach out to you within 24 hours.</p>
                <button
                  onClick={() => setShowFormSuccess(false)}
                  className="mt-3 text-emerald-800 font-bold hover:underline"
                >
                  Ask Another Question
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs text-slate-700">
                <div>
                  <label className="block font-bold text-slate-500 uppercase tracking-wider text-[9px] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-500 uppercase tracking-wider text-[9px] mb-1">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-500 uppercase tracking-wider text-[9px] mb-1">Subject Area</label>
                  <select
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1.5 focus:outline-none focus:border-brand-500"
                  >
                    <option value="Product Compatibility">Product Compatibility</option>
                    <option value="Custom Purity Synthesis">Custom Purity Synthesis</option>
                    <option value="Document Inquiries">Document Inquiries</option>
                    <option value="Bulk Contract Sourcing">Bulk Contract Sourcing</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-500 uppercase tracking-wider text-[9px] mb-1">Detailed Inquiry *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details about your buffer pH levels, cell line type, chromatography columns, or target flow thresholds..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-2 rounded transition-colors flex justify-center items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </aside>

      </div>
    </div>
  );
};
