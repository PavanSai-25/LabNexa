import React from 'react';
import { Shield, Sparkles, HelpCircle, FileText, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm mt-auto border-t border-slate-800 no-print">
      
      {/* 1. Value Proposition Banner */}
      <div className="bg-slate-950 border-b border-slate-800 py-6 px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        <div className="flex items-start space-x-3">
          <Shield className="w-6 h-6 text-brand-500 mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-slate-200 font-bold text-sm">Regulatory Compliance</h4>
            <p className="text-xs text-slate-400 mt-0.5">Full audit trail, lot-level COAs, ISO 9001 and CGMP certified supply chains.</p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <Sparkles className="w-6 h-6 text-brand-500 mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-slate-200 font-bold text-sm">Same-Day Dispatch</h4>
            <p className="text-xs text-slate-400 mt-0.5">Over 10,000 catalog items eligible for direct shipping if ordered by 2 PM.</p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <HelpCircle className="w-6 h-6 text-brand-500 mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-slate-200 font-bold text-sm">Scientific Support</h4>
            <p className="text-xs text-slate-400 mt-0.5">Connect directly with application chemists or cellular biology leads for advice.</p>
          </div>
        </div>
      </div>

      {/* 2. Structured Link Columns */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-2 md:grid-cols-5 gap-8 text-left">
        <div>
          <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-4">Products</h3>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Research Chemicals</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Buffers & Reagents</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Filtration Assemblies</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Genomics & PCR Kits</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Water Purifiers</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-4">Applications</h3>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Analytical HPLC / GC</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Cell Line Culturing</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Genomic Sequencing</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Spectrophotometry</button></li>
            <li><button onClick={() => onNavigate('products')} className="hover:text-white">Bioprocess Operations</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-4">Resources</h3>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => onNavigate('knowledge-hub')} className="hover:text-white">Method Protocols</button></li>
            <li><button onClick={() => onNavigate('support')} className="hover:text-white">SDS Search Database</button></li>
            <li><button onClick={() => onNavigate('support')} className="hover:text-white">COA Retrieval</button></li>
            <li><button onClick={() => onNavigate('knowledge-hub')} className="hover:text-white">Application Notes</button></li>
            <li><button onClick={() => onNavigate('support')} className="hover:text-white">FAQs & Troubleshooting</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-4">Corporate</h3>
          <ul className="space-y-2 text-xs">
            <li><button className="hover:text-white cursor-not-allowed">About LabNexa</button></li>
            <li><button className="hover:text-white cursor-not-allowed">Quality Standards</button></li>
            <li><button className="hover:text-white cursor-not-allowed">B2B E-Procurement</button></li>
            <li><button className="hover:text-white cursor-not-allowed">Careers at LabNexa</button></li>
            <li><button className="hover:text-white cursor-not-allowed">Sustainability</button></li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-4">Brand Ecosystem</h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-3">
            LabNexa is the parent platform of our premium research brand lines: 
            <strong> AuraChem</strong>, <strong>AuraPore</strong>, <strong>AuraGene</strong>, 
            <strong> AuraPure</strong>, and <strong>AuraPharma</strong>.
          </p>
          <div className="flex space-x-2">
            <span className="text-[10px] bg-slate-800 text-slate-300 font-semibold px-2 py-0.5 rounded">ISO 9001</span>
            <span className="text-[10px] bg-slate-800 text-slate-300 font-semibold px-2 py-0.5 rounded">CGMP</span>
          </div>
        </div>
      </div>

      {/* 3. Bottom Legal Section */}
      <div className="border-t border-slate-800 bg-slate-950 py-6 px-4 md:px-8 text-xs flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="text-left">
          <span className="font-semibold text-slate-300">© 2026 LabNexa Inc. All Rights Reserved.</span>
          <p className="text-[11px] text-slate-500 mt-1">
            Product specifications, packaging structures, and prices are subject to institutional contract rates. 
            All chemicals are sold exclusively for laboratory research or industrial biomanufacturing use.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-slate-400">
          <button className="hover:text-white">Privacy Policy</button>
          <span>•</span>
          <button className="hover:text-white">Terms of Sale</button>
          <span>•</span>
          <button className="hover:text-white">Cookie Settings</button>
        </div>
      </div>
    </footer>
  );
};
