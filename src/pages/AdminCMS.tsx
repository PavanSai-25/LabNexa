import React, { useState } from 'react';
import { Layers, Database, ShieldAlert, BarChart3, ToggleLeft, Edit3, Check, DollarSign, Activity, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product, products } from '../data/products';

interface AdminCMSProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCMS: React.FC<AdminCMSProps> = ({ onNavigate }) => {
  const { quotes, orders, updateRFQStatus, searchLogs } = useStore();
  const [activeAdminTab, setActiveAdminTab] = useState<'Inventory' | 'Quotes' | 'Orders' | 'Analytics'>('Quotes');

  // Local state for product pricing edits
  const [catalogItems, setCatalogItems] = useState<Product[]>(products);
  const [editingPriceSku, setEditingPriceSku] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);

  // RFQ Quote negotiation inputs
  const [rfqPriceOverrides, setRfqPriceOverrides] = useState<{ [rfqSku: string]: number }>({});

  const handleUpdatePrice = (prodId: string, sku: string) => {
    setCatalogItems(prev => 
      prev.map(p => {
        if (p.id === prodId) {
          return {
            ...p,
            options: p.options.map(opt => opt.sku === sku ? { ...opt, price: tempPrice } : opt)
          };
        }
        return p;
      })
    );
    setEditingPriceSku(null);
  };

  const handleToggleStock = (prodId: string) => {
    setCatalogItems(prev =>
      prev.map(p => {
        if (p.id === prodId) {
          const nextAvailability = p.availability === 'in-stock' || p.availability === 'ships-today' ? 'made-to-order' : 'ships-today';
          return {
            ...p,
            availability: nextAvailability,
            shippingToday: nextAvailability === 'ships-today'
          };
        }
        return p;
      })
    );
  };

  const handleApplyNegotiatedPrice = (rfqId: string, sku: string, price: number) => {
    setRfqPriceOverrides(prev => ({
      ...prev,
      [`${rfqId}_${sku}`]: price
    }));
  };

  const handleReleaseQuote = (rfq: typeof quotes[0]) => {
    // Compile quoted prices overrides
    const overrides: { [sku: string]: number } = {};
    rfq.items.forEach(item => {
      const customPrice = rfqPriceOverrides[`${rfq.id}_${item.option.sku}`];
      if (customPrice) {
        overrides[item.option.sku] = customPrice;
      }
    });

    updateRFQStatus(rfq.id, 'Price Quoted', overrides);
    alert(`🟢 Quote ${rfq.id} released with custom B2B rates. User Thorne has been notified inside their portal.`);
  };

  // Zero-Result search analytics
  const zeroResultSearches = searchLogs.filter(log => log.count === 0);

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Admin Title Bar */}
      <div className="bg-slate-900 text-white py-10 px-4 md:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <span className="text-[10px] bg-red-500/20 text-red-300 font-bold px-2.5 py-0.5 rounded border border-red-500/30 uppercase tracking-wide">
              Administrator Platform
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1.5 tracking-tight">Enterprise CMS Controller</h1>
            <p className="text-slate-400 text-xs mt-0.5">Manage live catalog pricing, review RFQs, and view search-loss indicators.</p>
          </div>
          
          <div className="bg-slate-800/80 border border-slate-700 rounded p-4 text-xs text-left max-w-sm flex items-center space-x-3">
            <Activity className="w-8 h-8 text-brand-400 flex-shrink-0" />
            <div>
              <span className="font-bold text-slate-200 uppercase text-[9px] block">System Health Status</span>
              <span className="text-slate-400 text-[11px]">All indexing pipelines (Elasticsearch, DB pools) are running normally.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Rail */}
        <aside className="lg:col-span-3 flex flex-col space-y-1">
          {['Quotes', 'Inventory', 'Orders', 'Analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveAdminTab(tab as any)}
              className={`w-full text-left px-4 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-colors ${activeAdminTab === tab ? 'bg-red-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200 bg-white border border-slate-200'}`}
            >
              {tab === 'Quotes' ? `RFQs Review Desk (${quotes.filter(q => q.status === 'Pending Review').length})` : tab === 'Inventory' ? 'Catalog Inventory' : tab === 'Analytics' ? 'Search Loss Analytics' : tab}
            </button>
          ))}
        </aside>

        {/* Content Box */}
        <main className="lg:col-span-9 bg-white border border-slate-200 rounded p-6 shadow-sm min-h-[460px]">
          
          {/* TAB 1: RFQ INBOX AND PRICING OVERRIDES */}
          {activeAdminTab === 'Quotes' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Pending RFQ Custom Quotes</h3>
              {quotes.filter(q => q.status === 'Pending Review').length > 0 ? (
                <div className="space-y-6">
                  {quotes.filter(q => q.status === 'Pending Review').map(rfq => (
                    <div key={rfq.id} className="border border-slate-200 rounded p-5 bg-slate-50/50">
                      
                      {/* Quote header */}
                      <div className="flex justify-between items-start mb-4 border-b border-slate-200 pb-3 text-xs">
                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">RFQ Reference ID</span>
                          <span className="font-extrabold text-slate-800 font-mono text-sm">{rfq.id}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">Company / Institution</span>
                          <span className="font-bold text-slate-700">{rfq.companyName} (Tax ID: {rfq.taxId})</span>
                        </div>
                      </div>

                      {/* Items loop */}
                      <div className="space-y-4 mb-5">
                        <h4 className="font-bold text-[10px] text-slate-400 uppercase tracking-wider">Compounded Materials Requested</h4>
                        
                        {rfq.items.map((item, idx) => {
                          const valKey = `${rfq.id}_${item.option.sku}`;
                          const overrideVal = rfqPriceOverrides[valKey] || item.option.price;
                          
                          return (
                            <div key={idx} className="bg-white border border-slate-200 p-3.5 rounded flex justify-between items-center text-xs">
                              <div className="max-w-[50%]">
                                <span className="font-semibold text-slate-850 block">{item.product.name}</span>
                                <span className="text-[10px] text-slate-400 block mt-0.5">SKU: {item.option.sku} ({item.option.size}) x {item.quantity} units</span>
                              </div>

                              {/* Negotiation rate selectors */}
                              <div className="flex items-center space-x-3 text-xs">
                                <div>
                                  <span className="text-slate-400 text-[9px] block text-right font-bold uppercase">Standard Price</span>
                                  <span className="font-semibold text-slate-700 block text-right">${item.option.price.toFixed(2)}</span>
                                </div>
                                <div className="w-28">
                                  <label className="block text-[9px] font-bold text-red-600 uppercase tracking-wider mb-0.5">Quoted Rate *</label>
                                  <div className="relative">
                                    <input
                                      type="number"
                                      value={overrideVal}
                                      onChange={(e) => handleApplyNegotiatedPrice(rfq.id, item.option.sku, parseFloat(e.target.value) || 0)}
                                      className="w-full pl-5 pr-2 py-1 border border-slate-350 rounded font-mono text-xs focus:outline-none"
                                    />
                                    <DollarSign className="w-3.5 h-3.5 text-slate-400 absolute left-1 top-1.5" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {rfq.notes && (
                        <div className="bg-white border border-slate-200 p-3 rounded text-xs mb-5">
                          <span className="font-bold text-[9px] text-slate-400 uppercase tracking-wider block mb-1">User Requirements Spec Notes:</span>
                          <p className="text-slate-650 italic">"{rfq.notes}"</p>
                        </div>
                      )}

                      {/* Release actions */}
                      <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
                        <button
                          onClick={() => handleReleaseQuote(rfq)}
                          className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs px-5 py-2 rounded shadow transition-colors"
                        >
                          Approve and Release Custom Rates
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No quote requests in review status.</p>
              )}
            </div>
          )}

          {/* TAB 2: CATALOG INVENTORY PRICES & STOCK */}
          {activeAdminTab === 'Inventory' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Live Product Pricing Index</h3>
              
              <div className="overflow-x-auto custom-scrollbar border border-slate-200 rounded">
                <table className="w-full text-xs text-slate-700 border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-800">
                      <th className="p-3 text-left w-1/3">Compound Name</th>
                      <th className="p-3 text-left">SKU Catalog</th>
                      <th className="p-3 text-right">Standard Rate</th>
                      <th className="p-3 text-center">Availability Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalogItems.map(p => (
                      <tr key={p.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                        <td className="p-3 font-semibold text-slate-850">
                          {p.name}
                          <span className="text-[10px] text-slate-400 block mt-0.5">Brand: {p.brand}</span>
                        </td>
                        <td className="p-3 font-mono text-slate-500">{p.options[0].sku}</td>
                        <td className="p-3 text-right">
                          {editingPriceSku === p.options[0].sku ? (
                            <div className="flex items-center space-x-1.5 justify-end">
                              <input
                                type="number"
                                value={tempPrice}
                                onChange={(e) => setTempPrice(parseFloat(e.target.value) || 0)}
                                className="w-16 px-1.5 py-0.5 border border-slate-350 rounded text-right focus:outline-none"
                              />
                              <button onClick={() => handleUpdatePrice(p.id, p.options[0].sku)} className="bg-emerald-600 text-white rounded p-0.5 hover:bg-emerald-500">
                                <Check className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end space-x-1.5">
                              <span className="font-mono font-semibold">${p.options[0].price.toFixed(2)}</span>
                              <button
                                onClick={() => { setEditingPriceSku(p.options[0].sku); setTempPrice(p.options[0].price); }}
                                className="text-slate-400 hover:text-brand-600"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleToggleStock(p.id)}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded ${p.availability === 'ships-today' || p.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}
                          >
                            {p.availability === 'ships-today' ? 'Ships Today' : 'Made To Order'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER ORDERS LIST */}
          {activeAdminTab === 'Orders' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Customer Order Logs</h3>
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border border-slate-250 rounded p-4 text-xs bg-slate-50/20">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-2 font-bold">
                      <span className="font-mono text-slate-800 text-sm">{order.id}</span>
                      <span className="text-slate-500">{order.date}</span>
                    </div>
                    <div className="space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-slate-650">
                          <span>{item.product.name} (x{item.quantity})</span>
                          <span>${(item.option.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 pt-2 mt-2 flex justify-between font-bold text-slate-850">
                      <span>Total Invoice:</span>
                      <span className="font-mono">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SEARCH LOSS ANALYTICS */}
          {activeAdminTab === 'Analytics' && (
            <div className="space-y-6 text-left">
              <div className="border-b border-slate-150 pb-2 mb-4">
                <h3 className="font-extrabold text-slate-800 text-sm">Search Logs & Query Analytics</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Capturing real-time queries to identify zero-result events.</p>
              </div>

              {/* Zero results list */}
              <div className="bg-red-50/50 border border-red-250 rounded p-5">
                <h4 className="font-extrabold text-red-800 text-xs uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <ShieldAlert className="w-4.5 h-4.5" />
                  <span>Search Loss: Zero Result Queries</span>
                </h4>
                <p className="text-[11px] text-red-700 leading-relaxed mb-4">
                  These query words represent researchers trying to find items that our current database indexes failed to match. 
                  Use alias actions to map query inputs to catalog codes.
                </p>

                {zeroResultSearches.length > 0 ? (
                  <div className="space-y-2">
                    {zeroResultSearches.map((log, idx) => (
                      <div key={idx} className="bg-white border border-red-200 rounded p-3 flex justify-between items-center text-xs">
                        <div>
                          <strong className="text-slate-800">"{log.query}"</strong>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Logged: {log.timestamp.substring(11, 16)} GMT</span>
                        </div>
                        <button
                          onClick={() => alert(`Map alias "${log.query}" to AC-ETH-998`)}
                          className="bg-red-700 hover:bg-red-800 text-white font-bold text-[10px] px-3.5 py-1.5 rounded transition-all"
                        >
                          Link Alias SKU
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-red-600 italic">No zero-result searches logged in this window.</p>
                )}
              </div>

              {/* Full Search log history */}
              <div className="mt-6 border border-slate-200 rounded p-4">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">Overall Query Activity Log</h4>
                <div className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar text-xs">
                  {searchLogs.map((log, idx) => (
                    <div key={idx} className="border-b border-slate-100 py-1.5 last:border-0 flex justify-between text-slate-650">
                      <span>Query keyword: <strong className="text-slate-800 font-mono">"{log.query}"</strong></span>
                      <span className="text-slate-500 font-semibold">{log.count} hits matched</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
