import React, { useState } from 'react';
import { Truck, Heart, FileText, Download, Layers, ShieldCheck, HelpCircle, Star, ShoppingCart, ShieldAlert } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product, products } from '../data/products';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ productId, onNavigate }) => {
  const { addToCart, addToCompare, compareList, removeFromCompare, toggleFavorite, user } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'safety' | 'documents' | 'reviews'>('overview');
  const [selectedSku, setSelectedSku] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [lotInput, setLotInput] = useState('');
  const [lotResult, setLotResult] = useState('');

  // Find product
  const prod = products.find(p => p.id === productId) || products[0];

  // Set initial selected SKU
  React.useEffect(() => {
    if (prod) {
      setSelectedSku(prod.options[0].sku);
      setQuantity(1);
    }
  }, [prod]);

  const activeOption = prod.options.find(o => o.sku === selectedSku) || prod.options[0];

  const handleAddToCart = () => {
    addToCart(prod, selectedSku, quantity);
  };

  const handleRequestQuote = () => {
    // Add to cart first, then navigate to RFQ
    addToCart(prod, selectedSku, quantity);
    onNavigate('cart');
  };

  const handleCompareToggle = () => {
    const isCompared = compareList.some(p => p.id === prod.id);
    if (isCompared) {
      removeFromCompare(prod.id);
    } else {
      addToCompare(prod);
    }
  };

  const handleLotLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lotInput.trim()) return;
    const lot = lotInput.trim().toUpperCase();

    if (lot.startsWith('LOT-2026-')) {
      setLotResult(`🟢 LOT SPECS VALIDATED: Batch ${lot} meets all certified purity criteria (Assay: ${prod.purity || 'N/A'}, H2O <0.02%). Lot analysis document is ready.`);
    } else {
      setLotResult(`⚠️ Lot reference "${lot}" was not found in our batch system. Try entering "LOT-2026-X41" or "LOT-2026-A22" to retrieve certificates.`);
    }
  };

  const isFavorite = user?.favorites.includes(prod.id);
  const isCompared = compareList.some(p => p.id === prod.id);

  // Render GHS pictograms
  const renderGHSPictograms = () => {
    if (!prod.hazardPictograms || prod.hazardPictograms.length === 0) return null;
    return (
      <div className="flex space-x-3 mt-3">
        {prod.hazardPictograms.map(pic => {
          let label = '';
          let symbol = '';
          switch (pic) {
            case 'flammable':
              label = 'Flammable';
              symbol = '🔥';
              break;
            case 'toxic':
              label = 'Toxic';
              symbol = '💀';
              break;
            case 'corrosive':
              label = 'Corrosive';
              symbol = '🧪';
              break;
            case 'harmful':
              label = 'Harmful / Irritant';
              symbol = '⚠️';
              break;
            case 'environmental':
              label = 'Environmental Hazard';
              symbol = '🐟';
              break;
          }
          return (
            <div key={pic} className="border-2 border-red-500 rounded p-2 text-center w-16 bg-white rotate-45 select-none" title={label}>
              <span className="text-xl block -rotate-45">{symbol}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('products')} className="hover:underline">Catalog</button>
          <span>/</span>
          <button onClick={() => onNavigate('products', { category: prod.category })} className="hover:underline">{prod.category}</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">{prod.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: TITLE & MAIN DETAILS (Col-span 8) */}
        <main className="lg:col-span-8 flex flex-col space-y-6">
          <div className="bg-white border border-slate-200 rounded p-6">
            
            {/* Header section */}
            <div className="flex justify-between items-start">
              <div>
                <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${prod.brand === 'AuraChem' ? 'bg-brand-50 text-brand-700 border-brand-100' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                  {prod.brand}
                </span>
                <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-2 tracking-tight">
                  {prod.name}
                </h1>
                
                {/* Synonyms list */}
                {prod.synonyms && prod.synonyms.length > 0 && (
                  <p className="text-xs text-slate-400 mt-1">
                    Synonyms: {prod.synonyms.join(', ')}
                  </p>
                )}
              </div>
              
              {/* Compare Checkbox */}
              <button
                onClick={handleCompareToggle}
                className={`flex items-center space-x-1.5 px-2.5 py-1 rounded border text-xs font-bold transition-all ${isCompared ? 'bg-brand-50 text-brand-700 border-brand-200' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isCompared ? 'Added to Compare' : 'Add to Compare'}</span>
              </button>
            </div>

            {/* Catalog Info Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 border-t border-b border-slate-200 py-4 text-xs bg-slate-50/50 px-4 rounded">
              <div>
                <span className="text-slate-400 block font-semibold uppercase text-[10px]">Catalog Number</span>
                <span className="font-extrabold text-slate-800 text-sm mt-0.5 block">{prod.catalogNumber}</span>
              </div>
              {prod.casNumber && (
                <div>
                  <span className="text-slate-400 block font-semibold uppercase text-[10px]">CAS Registry Number</span>
                  <span className="font-extrabold text-slate-800 text-sm mt-0.5 block">{prod.casNumber}</span>
                </div>
              )}
              {prod.formula && (
                <div>
                  <span className="text-slate-400 block font-semibold uppercase text-[10px]">Chemical Formula</span>
                  <code className="font-extrabold text-slate-800 text-sm mt-0.5 block">{prod.formula}</code>
                </div>
              )}
              {prod.molecularWeight && (
                <div>
                  <span className="text-slate-400 block font-semibold uppercase text-[10px]">Molecular Weight</span>
                  <span className="font-extrabold text-slate-800 text-sm mt-0.5 block">{prod.molecularWeight.toFixed(2)} g/mol</span>
                </div>
              )}
            </div>

            {/* TABBED DETAILS WINDOW */}
            <div className="mt-8">
              <div className="flex border-b border-slate-200 text-xs font-bold text-slate-500">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 border-b-2 transition-colors ${activeTab === 'overview' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-brand-600'}`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`px-4 py-2 border-b-2 transition-colors ${activeTab === 'specs' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-brand-600'}`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab('safety')}
                  className={`px-4 py-2 border-b-2 transition-colors ${activeTab === 'safety' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-brand-600'}`}
                >
                  Safety & Regulatory
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`px-4 py-2 border-b-2 transition-colors ${activeTab === 'documents' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-brand-600'}`}
                >
                  Document Center
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-4 py-2 border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-brand-600'}`}
                >
                  Reviews ({prod.reviews.length})
                </button>
              </div>

              {/* TAB CONTENT PANES */}
              <div className="py-6 text-sm text-slate-600 leading-relaxed text-left">
                
                {/* 1. OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    <p>{prod.description}</p>
                    
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mt-6">Product Information</h4>
                    <table className="w-full text-xs text-slate-700 border-collapse border border-slate-200">
                      <tbody>
                        <tr className="bg-slate-50">
                          <td className="border border-slate-200 p-2 font-bold w-1/3">Physical State</td>
                          <td className="border border-slate-200 p-2">{prod.physicalState}</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-200 p-2 font-bold">Storage Temperature</td>
                          <td className="border border-slate-200 p-2">{prod.storageTemperature}</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="border border-slate-200 p-2 font-bold">Purity / Standard</td>
                          <td className="border border-slate-200 p-2">{prod.purity || 'Lot specification check required'}</td>
                        </tr>
                        {prod.grade && (
                          <tr>
                            <td className="border border-slate-200 p-2 font-bold">Grade classification</td>
                            <td className="border border-slate-200 p-2">{prod.grade}</td>
                          </tr>
                        )}
                      </tbody>
                    </table>

                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mt-6">Recommended Applications</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {prod.applications.map(app => (
                        <span key={app} className="bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs text-slate-700 font-semibold">{app}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. SPECIFICATIONS TABLE */}
                {activeTab === 'specs' && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2 mb-4">Chemical Properties Matrix</h3>
                    <table className="w-full text-xs text-slate-700 border-collapse border border-slate-200">
                      <thead>
                        <tr className="bg-slate-100 text-slate-800">
                          <th className="border border-slate-200 p-2.5 text-left font-extrabold w-1/3">Property</th>
                          <th className="border border-slate-200 p-2.5 text-left font-extrabold">Certified Limit Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-slate-50">
                          <td className="border border-slate-200 p-2.5 font-bold">Assay (Purity GC)</td>
                          <td className="border border-slate-200 p-2.5 font-mono">{prod.purity || '≥99.0%'}</td>
                        </tr>
                        {prod.molecularWeight && (
                          <tr>
                            <td className="border border-slate-200 p-2.5 font-bold">Molecular Weight</td>
                            <td className="border border-slate-200 p-2.5 font-mono">{prod.molecularWeight.toFixed(2)} g/mol</td>
                          </tr>
                        )}
                        <tr className="bg-slate-50">
                          <td className="border border-slate-200 p-2.5 font-bold">Water content (Karl Fischer)</td>
                          <td className="border border-slate-200 p-2.5 font-mono">&lt; 0.02 %</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-200 p-2.5 font-bold">Evaporation residue</td>
                          <td className="border border-slate-200 p-2.5 font-mono">&lt; 0.0005 %</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="border border-slate-200 p-2.5 font-bold">Acidity (as Acetic Acid)</td>
                          <td className="border border-slate-200 p-2.5 font-mono">&lt; 0.002 %</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 3. SAFETY & REGULATORY */}
                {activeTab === 'safety' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">GHS Classification</h3>
                      <p className="text-xs text-slate-500 mt-1">Globally Harmonized System of Classification and Labelling of Chemicals.</p>
                      {renderGHSPictograms()}
                    </div>

                    {prod.hStatements && prod.hStatements.length > 0 && (
                      <div className="border-t border-slate-100 pt-4">
                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Hazard Statements (H-codes)</h4>
                        <ul className="list-disc pl-5 text-xs space-y-1 text-slate-700">
                          {prod.hStatements.map(h => <li key={h}>{h}</li>)}
                        </ul>
                      </div>
                    )}

                    {prod.pStatements && prod.pStatements.length > 0 && (
                      <div className="border-t border-slate-100 pt-4">
                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Precautionary Statements (P-codes)</h4>
                        <ul className="list-disc pl-5 text-xs space-y-1 text-slate-700">
                          {prod.pStatements.map(p => <li key={p}>{p}</li>)}
                        </ul>
                      </div>
                    )}

                    <div className="bg-slate-100 border border-slate-200 rounded p-4 flex flex-col sm:flex-row justify-between items-center text-slate-700 gap-4 mt-6">
                      <div className="text-left">
                        <h4 className="font-bold text-xs">Download Full Safety Data Sheet (SDS)</h4>
                        <p className="text-[11px] text-slate-500 mt-1">Standard regulatory documents compliant with OSHA HazCom 2012.</p>
                      </div>
                      <a
                        href={prod.documents.sdsUrl}
                        className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2 rounded flex items-center space-x-2 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download SDS PDF</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* 4. DOCUMENT CENTER */}
                {activeTab === 'documents' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Technical Documentation</h3>
                    <p className="text-xs text-slate-500 mt-1">Retrieve analytical certificates, product monographs, or validation certificates.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* COA lookup */}
                      <div className="border border-slate-200 bg-white rounded p-4">
                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Certificate of Analysis (COA) Lookup</h4>
                        <form onSubmit={handleLotLookup} className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Enter Lot Number (e.g. LOT-2026-X41)"
                            value={lotInput}
                            onChange={(e) => setLotInput(e.target.value)}
                            className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
                          />
                          <button
                            type="submit"
                            className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-1.5 rounded transition-all"
                          >
                            Lookup
                          </button>
                        </form>
                        {lotResult && (
                          <div className="mt-3 text-xs bg-slate-50 p-2 rounded border border-slate-100 text-slate-700 leading-relaxed font-semibold">
                            {lotResult}
                          </div>
                        )}
                      </div>

                      {/* Monograph downloads */}
                      <div className="border border-slate-200 bg-white rounded p-4 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Specification Datasheet (TDS)</h4>
                          <p className="text-[11px] text-slate-500">Comprehensive structural metadata, testing standards, and physical limits.</p>
                        </div>
                        <a
                          href={prod.documents.tdsUrl}
                          className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2 rounded text-center block mt-4"
                        >
                          Download Tech Datasheet (TDS)
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. REVIEWS */}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2 mb-4">Customer Verifications</h3>
                    {prod.reviews.length > 0 ? (
                      prod.reviews.map((rev, i) => (
                        <div key={i} className="border-b border-slate-100 pb-4 last:border-0">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-slate-800 text-xs">{rev.user}</span>
                            <span className="text-[10px] text-slate-400">{rev.date}</span>
                          </div>
                          <div className="flex text-amber-500 mt-1">
                            {Array.from({ length: rev.rating }).map((_, idx) => <Star key={idx} className="w-3.5 h-3.5 fill-current" />)}
                          </div>
                          <p className="text-xs text-slate-600 mt-2 font-medium">"{rev.comment}"</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 italic">No customer reviews yet. Lot specifications are certified prior to dispatch.</p>
                    )}
                  </div>
                )}

              </div>
            </div>

          </div>
        </main>

        {/* RIGHT COLUMN: BUYING & DISPATCH CONTROLS (Col-span 4) */}
        <aside className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm sticky top-20">
            
            {/* Stock status indicator */}
            <div className="flex justify-between items-center mb-4">
              <span className={`text-xs px-2.5 py-1 rounded font-bold flex items-center space-x-1 ${prod.availability === 'ships-today' || prod.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                {prod.availability === 'ships-today' && <Truck className="w-4 h-4 mr-0.5 text-emerald-600" />}
                <span>{prod.availability === 'ships-today' ? '🟢 SHIPS TODAY' : '🟡 1-3 DAYS DISPATCH'}</span>
              </span>

              <button
                onClick={() => toggleFavorite(prod.id)}
                className={`p-1.5 rounded border border-slate-200 hover:bg-slate-50 ${isFavorite ? 'text-rose-500 bg-rose-50 border-rose-200' : 'text-slate-400 bg-white'}`}
                title="Add to bookmarked list"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Packaging selector grid */}
            <div className="mb-6">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Available Packaging</h4>
              <div className="space-y-2">
                {prod.options.map(opt => (
                  <label
                    key={opt.sku}
                    onClick={() => setSelectedSku(opt.sku)}
                    className={`flex items-center justify-between border rounded p-3 cursor-pointer select-none text-xs ${selectedSku === opt.sku ? 'border-brand-600 bg-brand-50/20 font-bold' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="sku-selection"
                        checked={selectedSku === opt.sku}
                        onChange={() => setSelectedSku(opt.sku)}
                        className="text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                      />
                      <span>{opt.size}</span>
                    </div>
                    <span className="text-slate-800 font-extrabold">${opt.price.toFixed(2)}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Procurement rate card */}
            <div className="border-t border-slate-100 pt-4 mb-6 text-xs text-slate-600 bg-slate-50 p-4 rounded">
              <div className="flex justify-between items-center mb-2">
                <span>Your Contract Rate:</span>
                <span className="font-extrabold text-slate-800 text-sm">${activeOption.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] text-brand-600">
                <span>Volume Tier Discount (5+):</span>
                <span>Save 10% on bulk</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2">
                <span>SKU Code:</span>
                <span>{activeOption.sku}</span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-700">Quantity:</span>
              <div className="flex border border-slate-300 rounded overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border-r border-slate-300 font-bold"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center text-xs font-bold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border-l border-slate-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* BUY ACTIONS */}
            <div className="space-y-2.5">
              <button
                onClick={handleAddToCart}
                className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs py-2.5 rounded text-center transition-colors border border-brand-600 shadow-sm"
              >
                Add to Laboratory Cart
              </button>
              
              <button
                onClick={handleRequestQuote}
                className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs py-2.5 rounded text-center transition-all"
              >
                Request Custom RFQ
              </button>
            </div>

            {/* Quality Promise */}
            <div className="border-t border-slate-100 pt-4 mt-6 text-[10px] text-slate-400 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-600 flex-shrink-0" />
              <span>Certified lot tracking. COAs available inside Dashboard post-shipment.</span>
            </div>

          </div>
        </aside>

      </div>
    </div>
  );
};
