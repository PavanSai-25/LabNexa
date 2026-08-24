import React, { useState } from 'react';
import { Search, FileText, RefreshCw, Layers, Calendar, ChevronRight, ArrowRight, Shield, Database, Truck, BookOpen, UserCheck } from 'lucide-react';
import { categories, applications, industries, products } from '../data/products';

interface HomeProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [localSearch, setLocalSearch] = useState('');
  const [quickDocType, setQuickDocType] = useState<'SDS' | 'COA'>('SDS');
  const [quickDocInput, setQuickDocInput] = useState('');
  const [docFeedback, setDocFeedback] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      onNavigate('products', { search: localSearch });
    }
  };

  const handleQuickDocLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickDocInput.trim()) return;

    // Search catalog number or CAS or Lot
    const query = quickDocInput.trim().toUpperCase();
    
    if (quickDocType === 'SDS') {
      const match = products.find(p => 
        p.catalogNumber.toUpperCase() === query || 
        (p.casNumber && p.casNumber === query)
      );
      if (match) {
        setDocFeedback(`🟢 SDS Found for ${match.name}. Opening document portal...`);
        setTimeout(() => {
          onNavigate('support', { sdsQuery: query });
        }, 1200);
      } else {
        setDocFeedback(`❌ Unable to load document for "${quickDocInput}". Please try again.`);
      }
    } else {
      // COA requires Lot Number, mock lookup
      if (query.startsWith('LOT-')) {
        setDocFeedback(`🟢 COA found for batch ${query}. Opening document vault...`);
        setTimeout(() => {
          onNavigate('dashboard', { activeTab: 'Documents', highlightLot: query });
        }, 1200);
      } else {
        setDocFeedback(`💡 Try entering a lot number like "LOT-2026-X41".`);
      }
    }
  };

  // Discover some standard cards
  const categoryDetails = [
    { name: 'Chemicals', desc: 'Solvents, acids, synthesis reagents, and dry salts', image: '🧪' },
    { name: 'Reagents', desc: 'Organic synthesis blocks, catalysts, and pure elements', image: '🧬' },
    { name: 'Life Science', desc: 'Cell culture media, serum, antibodies, PCR reagents', image: '🧫' },
    { name: 'Analytical', desc: 'Chromatography solvents, reference columns, standards', image: '📊' },
    { name: 'Filtration', desc: 'PES/Nylon syringe filters, PVDF blotting membranes', image: '🕸️' },
    { name: 'Lab Equipment', desc: 'Type 1 water purifiers, micropipettes, bioprocess bags', image: '⚙️' }
  ];

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left">
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-brand-900 text-white py-16 px-4 md:px-8 border-b border-slate-700 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
            Scientific B2B Marketplace & Documentation Portal
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4">
            Accelerate Your Product Discovery & Procurement
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-8 font-normal">
            Find technical specifications, safety datasheets, and place bulk orders for research, development, and GMP manufacturing.
          </p>

          {/* Search bar inside Hero */}
          <form onSubmit={handleHeroSearch} className="max-w-3xl mx-auto flex shadow-2xl rounded-lg overflow-hidden bg-white p-1">
            <input
              type="text"
              placeholder="Search by catalog number, CAS number (e.g. 64-17-5), name, or application..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="flex-grow px-4 py-3.5 focus:outline-none text-slate-900 placeholder-slate-400 text-sm bg-transparent border-0"
            />
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm px-8 py-3.5 rounded transition-colors flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Search Catalog</span>
            </button>
          </form>

          {/* Quick Action Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs">
            <button onClick={() => onNavigate('quick-order')} className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded flex items-center space-x-2 transition-all">
              <RefreshCw className="w-3.5 h-3.5 text-brand-400" />
              <span>Quick Order Grid</span>
            </button>
            <button onClick={() => onNavigate('cart')} className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded flex items-center space-x-2 transition-all">
              <Layers className="w-3.5 h-3.5 text-brand-400" />
              <span>Request Custom RFQ</span>
            </button>
            <button onClick={() => onNavigate('products', { filterShipsToday: true })} className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded flex items-center space-x-2 transition-all hover:bg-emerald-500/30">
              <Truck className="w-3.5 h-3.5" />
              <span>Ships Today (Same-Day Dispatch)</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. QUICK DOCUMENT & STATUS LOOKUP PANEL */}
      <section className="bg-slate-100 border-b border-slate-200 py-6 px-4 md:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 text-left">
            <h3 className="font-bold text-slate-800 flex items-center space-x-2 text-base">
              <FileText className="w-5 h-5 text-brand-600" />
              <span>Instant Technical Documents</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">Retrieve Safety Data Sheets (SDS) or Certificate of Analysis (COA) directly.</p>
          </div>
          
          <div className="md:col-span-8">
            <form onSubmit={handleQuickDocLookup} className="flex flex-col sm:flex-row gap-3">
              <div className="flex border border-slate-300 rounded bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => { setQuickDocType('SDS'); setDocFeedback(''); }}
                  className={`px-3.5 py-2 text-xs font-bold transition-colors ${quickDocType === 'SDS' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  SDS
                </button>
                <button
                  type="button"
                  onClick={() => { setQuickDocType('COA'); setDocFeedback(''); }}
                  className={`px-3.5 py-2 text-xs font-bold border-l border-slate-200 transition-colors ${quickDocType === 'COA' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  COA
                </button>
              </div>
              <div className="flex-grow flex border border-slate-300 rounded bg-white overflow-hidden">
                <input
                  type="text"
                  placeholder={quickDocType === 'SDS' ? "Enter Catalog ID or CAS (e.g. AC-ETH-998)" : "Enter Lot/Batch Number (e.g. LOT-2026-X41)"}
                  value={quickDocInput}
                  onChange={(e) => setQuickDocInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs focus:outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-6 py-2.5 rounded transition-colors"
              >
                Lookup
              </button>
            </form>
            {docFeedback && (
              <p className="text-xs font-medium mt-2 text-slate-700 text-left">{docFeedback}</p>
            )}
          </div>
        </div>
      </section>

      {/* 3. DISCOVER BY NEED (CATEGORY CARDS) */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end border-b border-slate-200 pb-3 mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Discover Product Categories</h2>
            <p className="text-xs text-slate-500 mt-1">Browse our specialized inventories filtered by physical state and biological compliance.</p>
          </div>
          <button 
            onClick={() => onNavigate('products')} 
            className="text-brand-600 hover:text-brand-700 font-bold text-xs flex items-center space-x-1"
          >
            <span>View All Products</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {categoryDetails.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onNavigate('products', { category: cat.name })}
              className="bg-white border border-slate-200 rounded p-5 hover:shadow-lg hover:border-brand-500 cursor-pointer transition-all flex flex-col justify-between group h-44 text-left"
            >
              <div>
                <span className="text-3xl block mb-2">{cat.image}</span>
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-brand-600 transition-colors">{cat.name}</h3>
                <p className="text-[11px] text-slate-500 mt-1.5 line-clamp-3 leading-relaxed">{cat.desc}</p>
              </div>
              <div className="text-[10px] text-brand-600 font-bold flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                <span>Browse Category</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SHOP BY APPLICATION (WORKFLOW-FIRST DISCOVERY) */}
      <section className="py-12 px-4 md:px-8 bg-slate-100 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="bg-brand-100 text-brand-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Application-First Discovery</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight mt-2">Find Solutions for Your Workflow</h2>
            <p className="text-xs text-slate-500 mt-1">Discover compatible chemicals, consumables, and analytical kits grouped specifically by what you are trying to accomplish.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {applications.slice(0, 8).map((app) => (
              <div
                key={app}
                onClick={() => onNavigate('products', { filterApp: app })}
                className="bg-white border border-slate-200 hover:border-brand-500 hover:shadow-md cursor-pointer rounded p-4 text-left flex justify-between items-center group transition-all"
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workflow</h4>
                  <span className="text-xs font-bold text-slate-800 mt-1 block group-hover:text-brand-600 transition-colors">{app}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('knowledge-hub')}
              className="text-slate-700 hover:text-brand-600 font-bold text-xs border border-slate-300 rounded px-5 py-2 hover:bg-slate-50 transition-all inline-flex items-center space-x-2"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-600" />
              <span>Browse Technical Articles & Protocols</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. SHOP BY INDUSTRY */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-left mb-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Shop by Industry Requirements</h2>
          <p className="text-xs text-slate-500 mt-1">Sourcing compliance guides and specialized material catalogs matched to your industry sector.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {industries.slice(0, 4).map((ind, i) => {
            const indDescs = [
              'CGMP certified manufacturing materials, bulk active chemical supplies, and full validation documentation packages.',
              'Cell culture ingredients, stem cell approved serum, molecular biology enzymes, and high throughput filters.',
              'Flexible procurement channels, educational account discount structures, and direct SDS/COA lookup databases.',
              'Strict lot tracking protocols, clinical grade solvents, high precision liquid handling instruments, and test kits.'
            ];
            return (
              <div
                key={ind}
                onClick={() => onNavigate('products', { filterIndustry: ind })}
                className="bg-white border border-slate-200 rounded p-6 hover:shadow-lg cursor-pointer transition-all flex flex-col justify-between h-56 text-left border-l-4 border-l-brand-600"
              >
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">{ind} Sector</h3>
                  <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">{indDescs[i]}</p>
                </div>
                <div className="text-xs font-bold text-brand-600 flex items-center space-x-1 mt-4">
                  <span>Browse Recommended Catalog</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. LABNEXA PREMIUM BRANDS IN ACTION */}
      <section className="py-12 px-4 md:px-8 bg-slate-900 text-white text-left border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-left border-b border-slate-800 pb-4">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">Our Premium Scientific House Brands</h2>
            <p className="text-xs text-slate-400 mt-1">Each brand represents a strict discipline of quality control, ISO validation, and high performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-slate-800/50 border border-slate-800 rounded p-5 hover:bg-slate-800 transition-colors">
              <span className="text-[10px] bg-brand-500/20 text-brand-300 font-bold px-2 py-0.5 rounded border border-brand-500/20">AuraChem</span>
              <h4 className="font-bold text-sm text-slate-200 mt-2">Analytical Chemistry</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">High purity solvents, organic synthesis compounds, and high grade dry buffer ingredients.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-800 rounded p-5 hover:bg-slate-800 transition-colors">
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-500/20">AuraPore</span>
              <h4 className="font-bold text-sm text-slate-200 mt-2">Separations & Blotting</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Disposable syringe filtration components, vacuum filtration caps, and blotting membranes.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-800 rounded p-5 hover:bg-slate-800 transition-colors">
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded border border-indigo-500/20">AuraGene</span>
              <h4 className="font-bold text-sm text-slate-200 mt-2">Life Sciences</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">PCR Master Mix kits, animal sera (FBS), cell culture media, and molecular biology buffers.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-800 rounded p-5 hover:bg-slate-800 transition-colors">
              <span className="text-[10px] bg-sky-500/20 text-sky-300 font-bold px-2 py-0.5 rounded border border-sky-500/20">AuraPure</span>
              <h4 className="font-bold text-sm text-slate-200 mt-2">Liquid Management</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Calibration-certified single-channel adjustable micropipettes and liquid handling accessories.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-800 rounded p-5 hover:bg-slate-800 transition-colors">
              <span className="text-[10px] bg-rose-500/20 text-rose-300 font-bold px-2 py-0.5 rounded border border-rose-500/20">AuraPharma</span>
              <h4 className="font-bold text-sm text-slate-200 mt-2">CGMP Bioprocessing</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">USP Class VI single-use bioprocessing containers and bulk production media bags.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
