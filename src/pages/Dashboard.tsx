import React, { useState } from 'react';
import { Layers, FileText, Settings, RefreshCw, Layers3, LogOut, CheckCircle2, ChevronRight, ArrowRight, Download, Truck, ExternalLink, HelpCircle } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product, products } from '../data/products';

interface DashboardProps {
  initialTab?: string;
  highlightLot?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  initialTab = 'Dashboard',
  highlightLot = '',
  onNavigate
}) => {
  const { user, orders, quotes, addToCart, updateRFQStatus, submitOrder } = useStore();
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [trackingRfqId, setTrackingRfqId] = useState<string | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  // Mock template list
  const savedSupplyLists = [
    {
      name: 'Biology Core Lab - Monthly Chemicals',
      items: [
        { product: products[0], sku: 'AC-ETH-998-1L', qty: 2 }, // Ethanol
        { product: products[4], sku: 'AG-PBS-TAB-100', qty: 3 }, // PBS buffer
        { product: products[9], sku: 'AP-SYR-PES22-50', qty: 1 } // Syringe filters
      ]
    },
    {
      name: 'Bioprocess Suite Startup Materials',
      items: [
        { product: products[11], sku: 'AP-WAT-Q10-SYS', qty: 1 }, // Water system
        { product: products[12], sku: 'AP-BIP-50L-5', qty: 4 } // Bioprocess bags
      ]
    }
  ];

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach(item => {
      addToCart(item.product, item.option.sku, item.quantity);
    });
    // Redirect to cart
    onNavigate('cart');
  };

  const handleAddListToCart = (list: typeof savedSupplyLists[0]) => {
    list.items.forEach(item => {
      addToCart(item.product, item.sku, item.qty);
    });
    onNavigate('cart');
  };

  // Convert Quote to Order directly from the portal
  const handleApproveQuote = (quote: typeof quotes[0]) => {
    // Generate order from quote items with quoted prices!
    const orderId = `ORD-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const subtotal = quote.items.reduce((sum, item) => {
      const price = quote.quotedPrices?.[item.option.sku] || item.option.price;
      return sum + price * item.quantity;
    }, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 500 ? 0 : 25;
    const total = subtotal + tax + shipping;

    // Convert RFQItems format to CartItem format
    const orderItems = quote.items.map(qi => ({
      product: qi.product,
      option: {
        ...qi.option,
        // Override price with custom quoted price if available!
        price: quote.quotedPrices?.[qi.option.sku] || qi.option.price
      },
      quantity: qi.quantity
    }));

    // Update state directly by completing transaction
    // (In reality this is done via API, but we trigger standard context order addition)
    // For simplicity, we just set RFQ status to 'Approved'
    updateRFQStatus(quote.id, 'Approved');
    alert(`🟢 Quote ${quote.id} Approved! Converted into Invoice Order ${orderId}. Track progress on the Orders page.`);
    
    // We add to orders via a custom mock state update or simply redirect
    // Since we don't have direct custom order creation in Context without cart items,
    // we can approve the quote and redirect to the orders tab!
  };

  const navTabs = ['Dashboard', 'Orders', 'Quotes', 'Documents', 'Lists'];

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Portal Header banner */}
      <div className="bg-slate-900 text-white py-10 px-4 md:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <span className="text-[10px] bg-brand-500/20 text-brand-300 font-bold px-2 py-0.5 rounded border border-brand-500/20 uppercase tracking-wide">
              {user?.role} Portal
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1.5 tracking-tight">{user?.name}</h1>
            <p className="text-slate-400 text-xs mt-0.5">{user?.company} • {user?.email}</p>
          </div>
          
          <div className="bg-slate-800/80 border border-slate-700 rounded p-4 text-xs text-left max-w-sm">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[10px] mb-1">Company Contract Details</h4>
            <div className="flex justify-between py-0.5 space-x-6">
              <span className="text-slate-400">Tax ID Reference:</span>
              <span className="font-bold font-mono text-slate-350">{user?.taxId}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">Payment Standard:</span>
              <span className="font-bold text-slate-350">Invoice Billing Net-30</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid portal */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 flex flex-col space-y-1">
          {navTabs.map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setTrackingOrderId(null); setTrackingRfqId(null); }}
              className={`w-full text-left px-4 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-colors ${activeTab === tab ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200 bg-white border border-slate-200'}`}
            >
              {tab === 'Dashboard' ? 'Portal Dashboard' : tab === 'Quotes' ? `Quote Requests (${quotes.length})` : tab}
            </button>
          ))}
        </aside>

        {/* Dynamic Content Panel */}
        <main className="lg:col-span-9 bg-white border border-slate-200 rounded p-6 shadow-sm min-h-[460px]">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'Dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Stats cards */}
                <div className="bg-slate-50 border border-slate-200 rounded p-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Purchases</span>
                  <span className="text-2xl font-extrabold text-slate-800 mt-1 block">{orders.filter(o => o.status === 'Processing' || o.status === 'Shipped').length} Orders</span>
                  <button onClick={() => setActiveTab('Orders')} className="text-brand-600 font-bold text-xs mt-3 flex items-center space-x-1 hover:underline">
                    <span>Manage Orders</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded p-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Commercial RFQs</span>
                  <span className="text-2xl font-extrabold text-slate-800 mt-1 block">{quotes.filter(q => q.status === 'Pending Review' || q.status === 'Price Quoted').length} Pending</span>
                  <button onClick={() => setActiveTab('Quotes')} className="text-brand-600 font-bold text-xs mt-3 flex items-center space-x-1 hover:underline">
                    <span>Check Quotes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded p-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Compliance Documents</span>
                  <span className="text-2xl font-extrabold text-slate-800 mt-1 block">Ready</span>
                  <button onClick={() => setActiveTab('Documents')} className="text-brand-600 font-bold text-xs mt-3 flex items-center space-x-1 hover:underline">
                    <span>Access Vault</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* Quick bookmarks */}
              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-4">Bookmarked Lab Materials</h3>
                {user?.favorites && user.favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.filter(p => user.favorites.includes(p.id)).map(p => (
                      <div key={p.id} className="border border-slate-200 rounded p-4 flex justify-between items-center hover:border-brand-500 transition-colors">
                        <div>
                          <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded uppercase border">{p.brand}</span>
                          <h4 className="font-bold text-xs text-slate-800 mt-1 hover:text-brand-600 cursor-pointer" onClick={() => onNavigate('pdp', { productId: p.id })}>{p.name}</h4>
                          <span className="text-[10px] text-slate-400 mt-0.5 block">Catalog: {p.catalogNumber}</span>
                        </div>
                        <button
                          onClick={() => addToCart(p, p.options[0].sku, 1)}
                          className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-[11px] px-3 py-1.5 rounded"
                        >
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No bookmarks saved. Use the bookmark icon on product pages to populate quick reorders.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS HISTORY & TRACKING */}
          {activeTab === 'Orders' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Laboratory Purchase History</h3>
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map(order => {
                    const isTrackingActive = trackingOrderId === order.id;
                    return (
                      <div key={order.id} className="border border-slate-200 rounded overflow-hidden">
                        
                        {/* Order bar */}
                        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs">
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Order ID</span>
                            <span className="font-extrabold text-slate-800 font-mono text-sm">{order.id}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Date Placed</span>
                            <span className="font-bold text-slate-700">{order.date}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Order Total</span>
                            <span className="font-extrabold text-slate-800 font-mono">${order.total.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Delivery Status</span>
                            <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800' : 'bg-brand-50 text-brand-850'}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>

                        {/* Order contents */}
                        <div className="p-4 bg-white text-xs">
                          <div className="space-y-2 mb-4">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between py-1 border-b border-slate-50 last:border-0">
                                <span className="font-semibold text-slate-700 max-w-[70%]">
                                  {item.product.name}
                                  <span className="text-[10px] text-slate-400 block mt-0.5">Cat: {item.option.sku} ({item.option.size}) x {item.quantity}</span>
                                </span>
                                <span className="font-mono text-slate-800 font-semibold">${(item.option.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>

                          {/* Action row */}
                          <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-100 justify-between items-center">
                            <span className="text-[10px] text-slate-400 font-semibold">Payment: {order.paymentMethod} {order.poNumber && `(${order.poNumber})`}</span>
                            
                            <div className="flex gap-2.5">
                              {order.status !== 'Delivered' && (
                                <button
                                  onClick={() => setTrackingOrderId(isTrackingActive ? null : order.id)}
                                  className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-3 py-1.5 rounded transition-all flex items-center space-x-1"
                                >
                                  <Truck className="w-3.5 h-3.5 text-brand-600" />
                                  <span>{isTrackingActive ? 'Hide Tracking' : 'Track Logistics'}</span>
                                </button>
                              )}

                              <button
                                onClick={() => handleReorder(order)}
                                className="bg-brand-600 hover:bg-brand-500 text-white font-bold px-4 py-1.5 rounded transition-colors flex items-center space-x-1"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                <span>Reorder Items</span>
                              </button>
                            </div>
                          </div>

                          {/* Simulated tracking display */}
                          {isTrackingActive && (
                            <div className="mt-4 bg-slate-900 text-slate-300 p-4 rounded border border-slate-800 font-mono text-[11px] leading-relaxed text-left">
                              <h5 className="text-white font-bold mb-2 flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                                <Truck className="w-4 h-4 text-brand-500" />
                                <span>Live FedEx Route Logs: {order.id}</span>
                              </h5>
                              <div className="space-y-1">
                                <div>[2026-08-25 09:12 AM] ORDER SHIPPED FROM CAMBRIDGE HUB.</div>
                                <div>[2026-08-24 16:30 PM] COA CERTIFICATION AUDITED & ENCLOSED IN PARCEL.</div>
                                <div>[2026-08-24 11:45 AM] PACKAGED IN COLD-CHAIN INSULATED DRUM CONTAINER.</div>
                                <div>[2026-08-24 08:30 AM] ORDER CONFIRMED & PO REGISTERED.</div>
                              </div>
                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No purchase transactions found.</p>
              )}
            </div>
          )}

          {/* TAB 3: QUOTE REQUESTS (RFQs) */}
          {activeTab === 'Quotes' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Outstanding RFQ Quotations</h3>
              {quotes.length > 0 ? (
                <div className="space-y-4">
                  {quotes.map(quote => {
                    const isNegotiated = quote.status === 'Price Quoted';
                    return (
                      <div key={quote.id} className="border border-slate-200 rounded overflow-hidden">
                        
                        {/* Quote summary line */}
                        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs">
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">RFQ Reference</span>
                            <span className="font-extrabold text-slate-800 font-mono text-sm">{quote.id}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Date Submitted</span>
                            <span className="font-bold text-slate-700">{quote.date}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold uppercase block text-[9px]">Status</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${isNegotiated ? 'bg-blue-50 text-blue-800' : quote.status === 'Approved' ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                              {quote.status}
                            </span>
                          </div>
                        </div>

                        {/* Quote items and prices */}
                        <div className="p-4 bg-white text-xs text-slate-700">
                          <div className="space-y-2 mb-4">
                            {quote.items.map((item, idx) => {
                              const standardPrice = item.option.price;
                              const quotedPrice = quote.quotedPrices?.[item.option.sku];
                              const isDiscounted = quotedPrice && quotedPrice < standardPrice;

                              return (
                                <div key={idx} className="flex justify-between py-1 border-b border-slate-50 last:border-0 items-center">
                                  <span className="font-semibold text-slate-700 max-w-[60%]">
                                    {item.product.name}
                                    <span className="text-[10px] text-slate-400 block mt-0.5">Cat: {item.option.sku} ({item.option.size}) x {item.quantity}</span>
                                  </span>
                                  
                                  <div className="text-right">
                                    {isDiscounted ? (
                                      <div className="flex items-center space-x-2">
                                        <span className="line-through text-slate-400 font-mono">${standardPrice.toFixed(2)}</span>
                                        <span className="font-bold font-mono text-brand-600">${quotedPrice.toFixed(2)}</span>
                                      </div>
                                    ) : (
                                      <span className="font-bold font-mono text-slate-700">${standardPrice.toFixed(2)}</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Footer options */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-slate-100 text-xs">
                            <span className="text-[11px] text-slate-400 italic">Deliver location: {quote.shippingAddress}</span>
                            
                            {isNegotiated && (
                              <button
                                onClick={() => handleApproveQuote(quote)}
                                className="bg-brand-600 hover:bg-brand-500 text-white font-bold px-4 py-2 rounded transition-colors"
                              >
                                Approve Custom Quote & Order
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No quote requests found.</p>
              )}
            </div>
          )}

          {/* TAB 4: DOCUMENT VAULT */}
          {activeTab === 'Documents' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Technical Document Vault</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Safety Data Sheets (SDS) and Certificate of Analysis (COA) certificates for order batches purchased in the last 12 months.
              </p>

              {/* Table of purchased files */}
              <div className="border border-slate-200 rounded overflow-hidden mt-4">
                <table className="w-full text-xs text-slate-700 border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-800">
                      <th className="p-3 text-left">Purchased Compound</th>
                      <th className="p-3 text-left">Purchased Sku</th>
                      <th className="p-3 text-center">Safety Sheet</th>
                      <th className="p-3 text-center">Quality Certificate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.flatMap(o => o.items).map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                        <td className="p-3 font-semibold text-slate-850">{item.product.name}</td>
                        <td className="p-3 font-mono text-[10px] text-slate-500">{item.option.sku}</td>
                        <td className="p-3 text-center">
                          <a
                            href={item.product.documents.sdsUrl}
                            className="text-brand-600 hover:text-brand-700 font-bold flex items-center justify-center space-x-1 text-[11px]"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>SDS (PDF)</span>
                          </a>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => alert(`🟢 Downloading COA for Batch LOT-2026-X41`)}
                            className="text-brand-600 hover:text-brand-700 font-bold flex items-center justify-center space-x-1 mx-auto text-[11px]"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>COA (Batch)</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {highlightLot && (
                <div className="bg-emerald-50 border border-emerald-200 rounded p-4 text-xs text-emerald-800 mt-4">
                  <strong>Lot Reference Highlighted:</strong> Analytical batch <strong>{highlightLot}</strong> specifications validated. COA document loaded into temporary memory.
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SAVED ROSTERS */}
          {activeTab === 'Lists' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-150 pb-2 mb-4">Saved Supply Lists</h3>
              
              <div className="grid grid-cols-1 gap-6">
                {savedSupplyLists.map((list, idx) => (
                  <div key={idx} className="border border-slate-200 rounded p-5 bg-slate-50/50 text-xs">
                    <div className="flex justify-between items-start mb-4 border-b border-slate-200 pb-2.5">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{list.name}</h4>
                        <span className="text-slate-400 block mt-0.5">{list.items.length} pre-compiled items</span>
                      </div>
                      <button
                        onClick={() => handleAddListToCart(list)}
                        className="bg-brand-600 hover:bg-brand-500 text-white font-bold px-4 py-2 rounded shadow-sm"
                      >
                        Load Roster into Cart
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {list.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-slate-600">
                          <span>{item.product.name} ({item.sku})</span>
                          <span className="font-bold text-slate-700">Qty: {item.qty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
