import React, { useState } from 'react';
import { BookOpen, Calendar, User, Search, ChevronRight, FileText } from 'lucide-react';
import { knowledgeArticles } from '../data/knowledge';
import { products } from '../data/products';

interface KnowledgeHubProps {
  onNavigate: (page: string, params?: any) => void;
}

export const KnowledgeHub: React.FC<KnowledgeHubProps> = ({ onNavigate }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState<string>('All');

  const filteredArticles = knowledgeArticles.filter(art => {
    // Search matching
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      if (!art.title.toLowerCase().includes(q) && !art.summary.toLowerCase().includes(q) && !art.content.toLowerCase().includes(q)) {
        return false;
      }
    }
    // Type matching
    if (activeType !== 'All' && art.type !== activeType) {
      return false;
    }
    return true;
  });

  const selectedArticle = knowledgeArticles.find(a => a.id === selectedArticleId);

  // Parse custom links in contents
  const renderArticleContent = (content: string) => {
    // replace references [AC-ACN-HPLC](ref) with links
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('###')) {
        return <h3 key={idx} className="text-slate-900 font-extrabold text-sm uppercase tracking-wider mt-6 mb-2">{line.replace('###', '').trim()}</h3>;
      }
      if (line.startsWith('*')) {
        return <li key={idx} className="ml-5 list-disc text-xs text-slate-700 mb-1">{line.replace('*', '').trim()}</li>;
      }
      if (line.match(/^\d+\./)) {
        return <div key={idx} className="pl-4 text-xs text-slate-700 py-1"><strong className="text-slate-800">{line}</strong></div>;
      }

      // Check for inline references
      let processedLine: React.ReactNode = line;
      if (line.includes('[') && line.includes('](')) {
        // simple parsing
        const match = line.match(/\[(.*?)\]\((.*?)\)/);
        if (match) {
          const text = match[1];
          const type = match[2];
          
          // Match standard product code
          const matchingProduct = products.find(p => p.catalogNumber === text || p.name.includes(text));
          
          if (matchingProduct) {
            processedLine = (
              <span>
                {line.substring(0, line.indexOf('['))}
                <button
                  onClick={() => onNavigate('pdp', { productId: matchingProduct.id })}
                  className="text-brand-600 font-bold hover:underline"
                >
                  {text}
                </button>
                {line.substring(line.indexOf(')') + 1)}
              </span>
            );
          }
        }
      }

      return <p key={idx} className="text-xs text-slate-650 leading-relaxed mb-3">{processedLine}</p>;
    });
  };

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Knowledge Hub</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: LIST OF PUBLICATIONS (Col-span 4) */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded p-5 self-start space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-1 flex items-center space-x-1.5">
              <BookOpen className="w-4.5 h-4.5 text-brand-600" />
              <span>Scientific Publications</span>
            </h3>
            <p className="text-[10px] text-slate-400">Search laboratory protocols and application notes.</p>
          </div>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search literature index..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          {/* Filter Categories */}
          <div className="space-y-1.5 text-xs text-slate-600">
            {['All', 'Protocol', 'Application Note', 'Technical Guide'].map(type => (
              <button
                key={type}
                onClick={() => { setActiveType(type); setSelectedArticleId(null); }}
                className={`w-full text-left px-3 py-2 rounded font-semibold transition-colors ${activeType === type ? 'bg-brand-50 text-brand-700 border-l-2 border-brand-600' : 'hover:bg-slate-100'}`}
              >
                {type === 'All' ? 'All Publications' : type + 's'}
              </button>
            ))}
          </div>

          {/* List items */}
          <div className="border-t border-slate-100 pt-4 space-y-3.5">
            {filteredArticles.length > 0 ? (
              filteredArticles.map(art => (
                <div
                  key={art.id}
                  onClick={() => setSelectedArticleId(art.id)}
                  className={`p-3 border rounded cursor-pointer transition-all hover:bg-slate-50/50 ${selectedArticleId === art.id ? 'border-brand-500 bg-brand-50/10' : 'border-slate-200'}`}
                >
                  <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded border uppercase">
                    {art.type}
                  </span>
                  <h4 className="font-extrabold text-xs text-slate-800 mt-2 line-clamp-2 hover:text-brand-650">
                    {art.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 flex items-center space-x-2">
                    <span>{art.publishedDate}</span>
                  </p>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 italic text-center py-4">No matching articles found.</p>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN: ARTICLE VIEWER (Col-span 8) */}
        <main className="lg:col-span-8 bg-white border border-slate-200 rounded p-6 shadow-sm min-h-[460px]">
          {selectedArticle ? (
            <div>
              {/* Publication detail layout */}
              <div className="border-b border-slate-200 pb-4 mb-6">
                <span className="text-[10px] bg-brand-100 text-brand-800 font-extrabold px-2 py-0.5 rounded border border-brand-200 uppercase tracking-wide">
                  {selectedArticle.type}
                </span>
                
                <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-3 leading-tight tracking-tight">
                  {selectedArticle.title}
                </h1>

                <div className="flex flex-wrap text-slate-400 text-xs mt-3 gap-x-6 gap-y-1 items-center">
                  <span className="flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{selectedArticle.author}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Published: {selectedArticle.publishedDate}</span>
                  </span>
                </div>
              </div>

              {/* Summary Block */}
              <div className="bg-slate-50 border-l-4 border-l-brand-600 rounded-r p-4 mb-6 text-xs text-slate-600 leading-relaxed">
                <strong>Publication Abstract:</strong> {selectedArticle.summary}
              </div>

              {/* Render Content */}
              <article className="prose prose-slate max-w-none text-left">
                {renderArticleContent(selectedArticle.content)}
              </article>

              {/* Referenced Catalog Sku Shortcuts */}
              {selectedArticle.productsReferenced.length > 0 && (
                <div className="border-t border-slate-200 pt-6 mt-8">
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">Compounded Materials Referenced</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.filter(p => selectedArticle.productsReferenced.includes(p.catalogNumber) || selectedArticle.productsReferenced.includes(p.id)).map(p => (
                      <div key={p.id} className="border border-slate-200 rounded p-4 flex justify-between items-center hover:border-brand-500 transition-colors">
                        <div>
                          <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded uppercase border">{p.brand}</span>
                          <h5 className="font-bold text-xs text-slate-855 mt-1 hover:text-brand-600 cursor-pointer" onClick={() => onNavigate('pdp', { productId: p.id })}>{p.name}</h5>
                          <span className="text-[10px] text-slate-400 mt-0.5 block">SKU: {p.catalogNumber}</span>
                        </div>
                        
                        <button
                          onClick={() => onNavigate('pdp', { productId: p.id })}
                          className="bg-slate-850 hover:bg-slate-700 text-white font-semibold text-[11px] px-3.5 py-1.5 rounded transition-all"
                        >
                          Details
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* DEFAULT HUB WELCOME VIEW */
            <div className="flex flex-col items-center justify-center p-12 text-center h-full text-slate-500">
              <BookOpen className="w-16 h-16 text-slate-200 mb-4 animate-pulse" />
              <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">Scientific Knowledge Hub</h2>
              <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
                Select a publication, chromatography method protocol, or cellular biology application note from the directory column to begin review.
              </p>
              
              <div className="mt-8 border border-slate-200 rounded p-4 w-full max-w-md bg-slate-50 text-xs text-left">
                <span className="font-bold text-slate-800 uppercase text-[10px] block mb-2">Featured Publication</span>
                <h4 className="font-bold text-brand-650 hover:underline cursor-pointer" onClick={() => setSelectedArticleId('art-hplc-prep')}>
                  Optimizing Mobile Phase Preparation for High-Performance Liquid Chromatography (HPLC)
                </h4>
                <p className="text-slate-500 mt-1 line-clamp-2">A step-by-step guideline detailing clean mobile phase preparation to reduce baseline noise and prevent peak tailing.</p>
              </div>
            </div>
          )}
        </main>

      </div>
    </div>
  );
};
