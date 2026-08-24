import React, { useState, useEffect } from 'react';
import { RefreshCw, Clipboard, Trash2, CheckCircle2, AlertTriangle, Truck, Info } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product, products } from '../data/products';

interface QuickOrderRow {
  catalogNo: string;
  quantity: number;
  product: Product | null;
  selectedOptionSku: string;
}

interface QuickOrderProps {
  onNavigate: (page: string, params?: any) => void;
}

export const QuickOrder: React.FC<QuickOrderProps> = ({ onNavigate }) => {
  const { addToCart } = useStore();
  
  // Initialize with 6 empty rows
  const [rows, setRows] = useState<QuickOrderRow[]>(
    Array.from({ length: 6 }).map(() => ({
      catalogNo: '',
      quantity: 1,
      product: null,
      selectedOptionSku: ''
    }))
  );

  const [csvText, setCsvText] = useState('');
  const [parseFeedback, setParseFeedback] = useState('');

  // Handle SKU input field changes
  const handleCatalogNoChange = (index: number, val: string) => {
    const next = [...rows];
    next[index].catalogNo = val.trim();
    
    // Attempt lookup in product database
    const matched = products.find(p => 
      p.catalogNumber.toLowerCase() === val.trim().toLowerCase() ||
      p.options.some(opt => opt.sku.toLowerCase() === val.trim().toLowerCase())
    );

    if (matched) {
      next[index].product = matched;
      // If entered value matches a specific option SKU, select that SKU. Otherwise select first option SKU.
      const specificSkuMatch = matched.options.find(opt => opt.sku.toLowerCase() === val.trim().toLowerCase());
      next[index].selectedOptionSku = specificSkuMatch ? specificSkuMatch.sku : matched.options[0].sku;
    } else {
      next[index].product = null;
      next[index].selectedOptionSku = '';
    }
    setRows(next);
  };

  const handleQuantityChange = (index: number, qty: number) => {
    const next = [...rows];
    next[index].quantity = Math.max(1, qty);
    setRows(next);
  };

  const handleSkuOptionChange = (index: number, sku: string) => {
    const next = [...rows];
    next[index].selectedOptionSku = sku;
    setRows(next);
  };

  const handleAddRow = () => {
    setRows(prev => [...prev, { catalogNo: '', quantity: 1, product: null, selectedOptionSku: '' }]);
  };

  const handleClearRows = () => {
    setRows(Array.from({ length: 6 }).map(() => ({ catalogNo: '', quantity: 1, product: null, selectedOptionSku: '' })));
    setCsvText('');
    setParseFeedback('');
  };

  // CSV/Excel text parsing
  const handleParseCsv = () => {
    if (!csvText.trim()) return;

    // split lines
    const lines = csvText.split('\n');
    const importedRows: QuickOrderRow[] = [];
    let matchCount = 0;
    let failCount = 0;

    lines.forEach(line => {
      if (!line.trim()) return;

      // split by commas, tabs or semicolons
      const parts = line.split(/[,\t;]+/);
      const rawCatalogNo = parts[0]?.trim();
      const rawQty = parseInt(parts[1]?.trim()) || 1;

      if (rawCatalogNo) {
        // lookup
        const matched = products.find(p => 
          p.catalogNumber.toLowerCase() === rawCatalogNo.toLowerCase() ||
          p.options.some(opt => opt.sku.toLowerCase() === rawCatalogNo.toLowerCase())
        );

        if (matched) {
          matchCount++;
          const skuMatch = matched.options.find(opt => opt.sku.toLowerCase() === rawCatalogNo.toLowerCase());
          importedRows.push({
            catalogNo: rawCatalogNo.toUpperCase(),
            quantity: rawQty,
            product: matched,
            selectedOptionSku: skuMatch ? skuMatch.sku : matched.options[0].sku
          });
        } else {
          failCount++;
          importedRows.push({
            catalogNo: rawCatalogNo.toUpperCase(),
            quantity: rawQty,
            product: null,
            selectedOptionSku: ''
          });
        }
      }
    });

    if (importedRows.length > 0) {
      // Append or replace rows. We will replace current rows if empty, or append.
      // Let's replace the grid with parsed rows.
      setRows(importedRows);
      setParseFeedback(`🟢 Parsed successfully! Added ${matchCount} verified items. ${failCount > 0 ? `⚠️ ${failCount} items could not be found.` : ''}`);
    } else {
      setParseFeedback(`❌ Invalid format. Please provide CatalogNumber, Quantity rows.`);
    }
  };

  // Load all verified items into the cart
  const handleAddAllToCart = () => {
    const verifiedRows = rows.filter(r => r.product !== null);
    if (verifiedRows.length === 0) return;

    verifiedRows.forEach(row => {
      if (row.product) {
        addToCart(row.product, row.selectedOptionSku, row.quantity);
      }
    });

    // Navigate to cart
    onNavigate('cart');
  };

  const hasVerifiedItems = rows.some(r => r.product !== null);

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Quick Order</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: QUICK ORDER GRID (Col-span 8) */}
        <main className="lg:col-span-8 bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col space-y-6">
          <div className="border-b border-slate-150 pb-3">
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
              <RefreshCw className="w-6 h-6 text-brand-600 animate-spin-slow" />
              <span>Bulk Quick Order Grid</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter Catalog Numbers or packaging SKU identifiers directly to queue items. Tab out to trigger instant verification.
            </p>
          </div>

          {/* Quick Order Grid Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs text-slate-700 border-collapse border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                  <th className="p-3 border-r border-slate-200 text-left font-bold w-1/4">Catalog Number / SKU</th>
                  <th className="p-3 border-r border-slate-200 text-center font-bold w-20">Quantity</th>
                  <th className="p-3 border-r border-slate-200 text-left font-bold w-1/3">Validated Product Description</th>
                  <th className="p-3 border-r border-slate-200 text-left font-bold">Size Selector</th>
                  <th className="p-3 text-right font-bold w-28">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => {
                  const product = row.product;
                  const activeSku = row.selectedOptionSku;
                  const activeOption = product?.options.find(opt => opt.sku === activeSku);
                  const itemSubtotal = activeOption ? activeOption.price * row.quantity : 0;

                  return (
                    <tr key={idx} className="border-b border-slate-250 hover:bg-slate-50/50">
                      {/* Catalog input */}
                      <td className="p-2 border-r border-slate-200">
                        <input
                          type="text"
                          placeholder="e.g. AC-ETH-998"
                          value={row.catalogNo}
                          onChange={(e) => handleCatalogNoChange(idx, e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 uppercase"
                        />
                      </td>

                      {/* Quantity Input */}
                      <td className="p-2 border-r border-slate-200">
                        <input
                          type="number"
                          min="1"
                          value={row.quantity}
                          onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value) || 1)}
                          className="w-full px-2 py-1.5 border border-slate-300 rounded text-center font-bold focus:outline-none focus:ring-1 focus:ring-brand-500"
                        />
                      </td>

                      {/* Validation Description */}
                      <td className="p-2 border-r border-slate-200">
                        {product ? (
                          <div className="flex items-start space-x-2 text-slate-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="font-bold line-clamp-1">{product.name}</span>
                              <span className="text-[10px] text-slate-400 block uppercase">Brand: {product.brand}</span>
                            </div>
                          </div>
                        ) : row.catalogNo ? (
                          <div className="flex items-center space-x-1 text-rose-600 font-semibold">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Catalog ID Not Found</span>
                          </div>
                        ) : (
                          <span className="text-slate-300 italic">Enter Catalog ID above</span>
                        )}
                      </td>

                      {/* Size option selector */}
                      <td className="p-2 border-r border-slate-200">
                        {product ? (
                          <select
                            value={activeSku}
                            onChange={(e) => handleSkuOptionChange(idx, e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded text-xs px-2 py-1 text-slate-700 focus:outline-none focus:border-brand-500"
                          >
                            {product.options.map(opt => (
                              <option key={opt.sku} value={opt.sku}>{opt.size} - ${opt.price.toFixed(2)}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-slate-300 italic">—</span>
                        )}
                      </td>

                      {/* Subtotal */}
                      <td className="p-2 text-right font-mono font-bold text-slate-700">
                        {itemSubtotal > 0 ? `$${itemSubtotal.toFixed(2)}` : '$0.00'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Action Row */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={handleAddRow}
              className="text-xs font-bold text-brand-600 hover:text-brand-500 hover:underline border border-brand-200 hover:bg-brand-50/20 px-4 py-2 rounded"
            >
              + Add Row Block
            </button>

            <button
              onClick={handleClearRows}
              className="text-xs font-bold text-slate-500 hover:text-slate-600 flex items-center space-x-1 border border-slate-300 bg-white rounded px-4 py-2 hover:bg-slate-100/50"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Form</span>
            </button>
          </div>
        </main>

        {/* RIGHT COLUMN: TEXT AREA CSV IMPORT & CHECKOUT ACTIONS (Col-span 4) */}
        <aside className="lg:col-span-4 flex flex-col space-y-6">
          {/* CSV copy paste importer */}
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Clipboard className="w-4 h-4 text-brand-600" />
              <span>Paste CSV / Excel Data</span>
            </h3>
            <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
              Format: **CatalogNumber, Quantity** (one pair per line). CSV, Tab, or semicolon delimiters are supported.
            </p>
            <textarea
              rows={4}
              placeholder="e.g.&#10;AC-ETH-998, 5&#10;AG-PBS-TAB, 10&#10;AP-PVDF-045, 1"
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded font-mono text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none mb-3 bg-slate-50"
            ></textarea>
            
            <button
              onClick={handleParseCsv}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2 rounded transition-colors text-center"
            >
              Parse & Load Data
            </button>

            {parseFeedback && (
              <div className="mt-3 text-xs bg-slate-50 p-2.5 rounded border border-slate-100 text-slate-700 leading-relaxed font-semibold">
                {parseFeedback}
              </div>
            )}
          </div>

          {/* Add all to cart button card */}
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm text-left">
            <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-3">Order Total Summary</h4>
            
            <div className="flex justify-between items-center mb-6 text-xs">
              <span>Subtotal:</span>
              <span className="font-mono font-bold text-slate-800 text-base">
                ${rows.reduce((sum, r) => {
                  const opt = r.product?.options.find(o => o.sku === r.selectedOptionSku);
                  return sum + (opt ? opt.price * r.quantity : 0);
                }, 0).toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleAddAllToCart}
              disabled={!hasVerifiedItems}
              className={`w-full text-xs font-semibold py-2.5 rounded text-center transition-all ${hasVerifiedItems ? 'bg-brand-600 hover:bg-brand-500 text-white cursor-pointer border border-brand-600 shadow-sm' : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-200'}`}
            >
              Add Verified Items to Cart
            </button>

            <div className="border-t border-slate-100 pt-4 mt-5 text-[10px] text-slate-400 flex items-center space-x-1">
              <Info className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" />
              <span>Contract rates and tax will apply during cart review.</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};
