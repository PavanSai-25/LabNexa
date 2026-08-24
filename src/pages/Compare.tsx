import React, { useState } from 'react';
import { Layers, Trash2, ArrowRight, ShoppingCart, HelpCircle, AlertCircle, Info, Sparkles, Flame } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product } from '../data/products';

interface CompareProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Compare: React.FC<CompareProps> = ({ onNavigate }) => {
  const { compareList, removeFromCompare, clearCompare, addToCart } = useStore();
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  // Return specific highlight badge based on product specs
  const getHighlights = (p: Product, list: Product[]) => {
    const highlights: { label: string; style: string; icon: string }[] = [];
    if (list.length < 2) return highlights;

    // Check Highest Purity
    const getPurityNum = (prod: Product) => parseFloat(prod.purity?.replace(/[^\d.]/g, '') || '0');
    const purities = list.map(getPurityNum);
    const maxPurity = Math.max(...purities);
    if (getPurityNum(p) === maxPurity && maxPurity > 0) {
      highlights.push({ label: 'Highest Purity', style: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: '✨' });
    }

    // Check Best Value (Lowest price per unit size)
    // Simple mock check
    const prices = list.map(prod => prod.options[0].price);
    const minPrice = Math.min(...prices);
    if (p.options[0].price === minPrice) {
      highlights.push({ label: 'Best Value', style: 'bg-blue-50 text-blue-800 border-blue-200', icon: '💎' });
    }

    // Check Fastest Availability
    if (p.availability === 'ships-today') {
      highlights.push({ label: 'Ships Today', style: 'bg-amber-50 text-amber-800 border-amber-200', icon: '⚡' });
    }

    return highlights;
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.options[0].sku, 1);
  };

  const isRowDifferent = (field: keyof Product | 'price' | 'size') => {
    if (compareList.length < 2) return false;
    const firstVal = getRowValue(compareList[0], field);
    return compareList.some(p => getRowValue(p, field) !== firstVal);
  };

  const getRowValue = (p: Product, field: keyof Product | 'price' | 'size'): string => {
    if (field === 'price') return `$${p.options[0].price.toFixed(2)}`;
    if (field === 'size') return p.options[0].size;
    const val = p[field as keyof Product];
    if (typeof val === 'undefined') return 'N/A';
    if (typeof val === 'object') return JSON.stringify(val);
    return String(val);
  };

  const specRows: { label: string; field: keyof Product | 'price' | 'size' }[] = [
    { label: 'CAS Number', field: 'casNumber' },
    { label: 'Purity Standard', field: 'purity' },
    { label: 'Purity Grade', field: 'grade' },
    { label: 'Chemical Formula', field: 'formula' },
    { label: 'Molecular Weight', field: 'molecularWeight' },
    { label: 'Physical State', field: 'physicalState' },
    { label: 'Storage Temperature', field: 'storageTemperature' },
    { label: 'Standard Packaging', field: 'size' },
    { label: 'Lead Time', field: 'availability' },
    { label: 'Base Contract Price', field: 'price' }
  ];

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Product Comparison</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-200 pb-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
              <Layers className="w-6 h-6 text-brand-600" />
              <span>Specification Comparison Matrix</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Compare chemical formulations, purity thresholds, and availability matrices. Up to 4 products.
            </p>
          </div>
          
          {compareList.length > 0 && (
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={highlightDiffs}
                  onChange={(e) => setHighlightDiffs(e.target.checked)}
                  className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-4 h-4"
                />
                <span>Highlight Parameter Differences</span>
              </label>

              <button
                onClick={clearCompare}
                className="text-xs font-bold text-slate-500 hover:text-rose-600 flex items-center space-x-1 border border-slate-300 rounded px-3 py-1.5 hover:bg-slate-50 transition-colors bg-white"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Matrix</span>
              </button>
            </div>
          )}
        </div>

        {/* MATRIX CONTENT */}
        {compareList.length > 0 ? (
          <div className="bg-white border border-slate-200 rounded overflow-x-auto shadow-sm custom-scrollbar">
            <table className="w-full text-xs text-slate-700 border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                  {/* Empty corner cell */}
                  <th className="p-4 border-r border-slate-200 text-left font-bold min-w-56 bg-slate-50">Technical Attributes</th>
                  
                  {/* Product Header Columns */}
                  {compareList.map((p) => {
                    const hls = getHighlights(p, compareList);
                    return (
                      <th key={p.id} className="p-4 border-r border-slate-200 text-left font-bold min-w-64 max-w-72 relative align-top bg-white">
                        
                        {/* Remove button */}
                        <button
                          onClick={() => removeFromCompare(p.id)}
                          className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors p-1"
                          title="Remove from matrix"
                        >
                          ✕
                        </button>

                        <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded border uppercase">
                          {p.brand}
                        </span>

                        <h3 className="font-extrabold text-sm text-slate-900 mt-2 hover:text-brand-600 transition-colors cursor-pointer line-clamp-2 pr-6" onClick={() => onNavigate('pdp', { productId: p.id })}>
                          {p.name}
                        </h3>
                        <p className="text-[10px] text-slate-400 mt-1">PN: {p.catalogNumber}</p>

                        {/* Attribute Badges */}
                        <div className="flex flex-wrap gap-1 mt-3">
                          {hls.map((badge, idx) => (
                            <span key={idx} className={`text-[9px] font-extrabold px-2 py-0.5 rounded border ${badge.style} flex items-center space-x-0.5`}>
                              <span>{badge.icon}</span>
                              <span>{badge.label}</span>
                            </span>
                          ))}
                        </div>

                        {/* Checkout panel */}
                        <div className="mt-4 bg-slate-50 border border-slate-200 rounded p-3 flex justify-between items-center">
                          <span className="font-extrabold text-slate-800 text-sm">${p.options[0].price.toFixed(2)}</span>
                          <button
                            onClick={() => handleAddToCart(p)}
                            className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-3 py-1.5 rounded transition-colors flex items-center space-x-1"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        </div>

                      </th>
                    );
                  })}

                  {/* Add Slot columns to fill grid if compare list size < 4 */}
                  {Array.from({ length: 4 - compareList.length }).map((_, idx) => (
                    <th key={idx} className="p-4 border-r border-slate-200 text-center bg-slate-50/50 min-w-64 max-w-72 align-middle text-slate-400">
                      <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded h-full bg-white/40">
                        <Layers className="w-8 h-8 text-slate-300 mb-2" />
                        <span className="text-xs font-semibold block text-slate-400">Add product column to compare</span>
                        <button
                          onClick={() => onNavigate('products')}
                          className="mt-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 text-xs font-semibold px-3.5 py-1.5 rounded shadow-sm transition-all"
                        >
                          Browse Catalog
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              
              {/* Properties Rows */}
              <tbody>
                {specRows.map((row) => {
                  const isDiff = highlightDiffs && isRowDifferent(row.field);
                  return (
                    <tr
                      key={row.label}
                      className={`border-b border-slate-200 ${isDiff ? 'bg-amber-50/40 text-amber-900 font-medium' : ''}`}
                    >
                      <td className="p-4 border-r border-slate-200 font-extrabold text-slate-700 bg-slate-50/80">
                        <div className="flex items-center space-x-1">
                          <span>{row.label}</span>
                          {isDiff && <span title="Values differ across selected catalog rows"><Info className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" /></span>}
                        </div>
                      </td>
                      
                      {compareList.map((p) => {
                        const val = getRowValue(p, row.field);
                        return (
                          <td key={p.id} className="p-4 border-r border-slate-200 font-mono align-top text-xs text-slate-800">
                            {row.field === 'availability' ? (
                              <span className={`px-2 py-0.5 rounded font-semibold inline-block ${val === 'ships-today' || val === 'in-stock' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                                {val === 'ships-today' ? 'Ships Today' : val === 'in-stock' ? 'In Stock' : '1-3 Days'}
                              </span>
                            ) : (
                              val
                            )}
                          </td>
                        );
                      })}

                      {/* Empty values matching blank slot count */}
                      {Array.from({ length: 4 - compareList.length }).map((_, idx) => (
                        <td key={idx} className="p-4 border-r border-slate-200 bg-slate-50/20"></td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="bg-white border border-slate-200 rounded p-16 text-center max-w-xl mx-auto flex flex-col items-center shadow-sm">
            <Layers className="w-16 h-16 text-slate-300 mb-4" />
            <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">No Comparison Candidates Selected</h2>
            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Use checkboxes on the catalog listing or PDP pages to queue up to 4 scientific products for structured parameter difference reviews.
            </p>
            <button
              onClick={() => onNavigate('products')}
              className="mt-6 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-2.5 rounded shadow transition-all border border-brand-600"
            >
              Browse Catalog for Compounds
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
