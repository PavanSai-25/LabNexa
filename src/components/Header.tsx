import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, HelpCircle, FileText, Globe, User, BookOpen, Layers, BarChart, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { products } from '../data/products';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { cart, compareList, user, switchUserRole, logSearch } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState<string | null>(null);
  const autocompleteRef = useRef<HTMLDivElement>(null);

  // Close autocomplete on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target as Node)) {
        setShowAutocomplete(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Total items in cart
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Perform query matching
  const getSearchResults = (query: string) => {
    if (!query.trim()) return { matchedProducts: [], matchedCas: [], matchedCategories: [], matchedApps: [] };
    const clean = query.toLowerCase().trim();

    const matchedProducts = products.filter(p => 
      p.name.toLowerCase().includes(clean) ||
      p.catalogNumber.toLowerCase().includes(clean) ||
      p.casNumber?.toLowerCase().includes(clean) ||
      p.synonyms?.some(syn => syn.toLowerCase().includes(clean)) ||
      p.formula?.toLowerCase().includes(clean)
    );

    const matchedCas = Array.from(new Set(
      products.filter(p => p.casNumber && p.casNumber.includes(clean)).map(p => p.casNumber)
    )) as string[];

    const matchedCategories = Array.from(new Set(
      products.filter(p => p.category.toLowerCase().includes(clean) || p.subCategory.toLowerCase().includes(clean))
        .map(p => p.subCategory)
    ));

    const matchedApps = Array.from(new Set(
      products.flatMap(p => p.applications).filter(app => app.toLowerCase().includes(clean))
    ));

    return { matchedProducts: matchedProducts.slice(0, 5), matchedCas: matchedCas.slice(0, 3), matchedCategories: matchedCategories.slice(0, 3), matchedApps: matchedApps.slice(0, 3) };
  };

  const { matchedProducts, matchedCas, matchedCategories, matchedApps } = getSearchResults(searchQuery);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      logSearch(searchQuery, matchedProducts.length);
      setShowAutocomplete(false);
      onNavigate('products', { search: searchQuery });
    }
  };

  const handleAutocompleteItemClick = (type: string, value: string, id?: string) => {
    setShowAutocomplete(false);
    if (type === 'product' && id) {
      onNavigate('pdp', { productId: id });
    } else if (type === 'cas') {
      setSearchQuery(value);
      onNavigate('products', { filterCas: value });
    } else if (type === 'category') {
      onNavigate('products', { category: value });
    } else if (type === 'app') {
      onNavigate('products', { filterApp: value });
    }
  };

  return (
    <header className="w-full relative z-50 no-print">
      {/* 1. TOP UTILITY BAR */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 md:px-8 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-6">
          <button className="hover:text-white flex items-center space-x-1">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>United States / English</span>
          </button>
          <div className="hidden md:flex items-center space-x-4 border-l border-slate-700 pl-4">
            <span className="text-slate-400">Support Desk:</span>
            <span className="font-semibold text-slate-200">1-800-555-LABNEXA</span>
          </div>
        </div>

        {/* User Persona Switcher for Quick Demos */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="flex items-center space-x-2 border-r border-slate-700 pr-4">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Demo User Profile:</span>
            <select
              value={user?.role || 'Lab Manager'}
              onChange={(e) => switchUserRole(e.target.value as any)}
              className="bg-slate-800 text-white rounded border border-slate-700 text-xs px-2 py-0.5 focus:outline-none focus:border-brand-500"
            >
              <option value="Researcher">Researcher (Dr. Thorne)</option>
              <option value="Lab Manager">Lab Manager (Dr. Thorne)</option>
              <option value="Procurement Officer">Procurement Officer (Sarah J.)</option>
              <option value="Admin">Admin Console</option>
            </select>
          </div>
          <button onClick={() => onNavigate('dashboard')} className="hover:text-white flex items-center space-x-1">
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Order Status</span>
          </button>
          <button onClick={() => onNavigate('support')} className="hover:text-white flex items-center space-x-1">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Technical Help</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 py-3.5 px-4 md:px-8 flex flex-col md:flex-row items-center md:justify-between space-y-3 md:space-y-0">
        <div className="flex justify-between items-center w-full md:w-auto">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center space-x-2.5 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 bg-brand-600 rounded flex items-center justify-center text-white font-bold tracking-widest text-lg group-hover:bg-brand-500 transition-colors">
              LN
            </div>
            <div>
              <span className="font-extrabold text-slate-800 text-lg tracking-tight">LAB</span>
              <span className="text-brand-600 font-medium text-xs block -mt-1 tracking-widest">NEXA</span>
            </div>
          </div>
          
          {/* Mobile Cart/Account row */}
          <div className="flex md:hidden items-center space-x-4">
            <button onClick={() => onNavigate('cart')} className="p-2 text-slate-600 hover:text-brand-600 relative">
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white rounded-full text-[10px] font-bold w-4 h-4 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button onClick={() => onNavigate('dashboard')} className="p-2 text-slate-600 hover:text-brand-600">
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* 3. INTELLIGENT SEARCH INPUT */}
        <div className="w-full md:max-w-2xl relative" ref={autocompleteRef}>
          <form onSubmit={handleSearchSubmit} className="flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, CAS numbers, catalog IDs (e.g. 64-17-5, AC-ETH-998)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAutocomplete(true);
                }}
                onFocus={() => setShowAutocomplete(true)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-l focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-sm placeholder-slate-400 bg-slate-50 hover:bg-slate-100/50"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-500 text-white text-sm px-5 py-2 rounded-r transition-colors font-medium border border-brand-600"
            >
              Search
            </button>
          </form>

          {/* AUTOCOMPLETE DROPDOWN */}
          {showAutocomplete && searchQuery.trim() && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded shadow-xl max-h-[480px] overflow-y-auto z-50 text-left custom-scrollbar">
              
              {/* CAS Matches */}
              {matchedCas.length > 0 && (
                <div className="p-2 border-b border-slate-100">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2.5 py-1">CAS Registry Number</h4>
                  {matchedCas.map(cas => (
                    <div
                      key={cas}
                      onClick={() => handleAutocompleteItemClick('cas', cas)}
                      className="px-2.5 py-1.5 hover:bg-slate-50 rounded text-sm text-brand-600 cursor-pointer flex justify-between items-center"
                    >
                      <span className="font-semibold">{cas}</span>
                      <span className="text-xs text-slate-400">Filter by CAS</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Categories */}
              {matchedCategories.length > 0 && (
                <div className="p-2 border-b border-slate-100">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2.5 py-1">Matching Categories</h4>
                  {matchedCategories.map(cat => (
                    <div
                      key={cat}
                      onClick={() => handleAutocompleteItemClick('category', cat)}
                      className="px-2.5 py-1.5 hover:bg-slate-50 rounded text-sm text-slate-700 cursor-pointer flex justify-between items-center"
                    >
                      <span>{cat}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Browse</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Applications */}
              {matchedApps.length > 0 && (
                <div className="p-2 border-b border-slate-100">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2.5 py-1">Related Applications</h4>
                  {matchedApps.map(app => (
                    <div
                      key={app}
                      onClick={() => handleAutocompleteItemClick('app', app)}
                      className="px-2.5 py-1.5 hover:bg-slate-50 rounded text-sm text-slate-700 cursor-pointer flex justify-between items-center"
                    >
                      <span>{app}</span>
                      <span className="text-xs text-slate-400">Shop Application</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Matching Products */}
              <div className="p-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2.5 py-1">Products</h4>
                {matchedProducts.length > 0 ? (
                  matchedProducts.map(prod => (
                    <div
                      key={prod.id}
                      onClick={() => handleAutocompleteItemClick('product', prod.name, prod.id)}
                      className="px-2.5 py-2 hover:bg-slate-50 rounded cursor-pointer border-b border-slate-50 last:border-0 flex justify-between items-start"
                    >
                      <div className="max-w-[75%]">
                        <div className="text-sm font-semibold text-slate-800 truncate">{prod.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5 flex space-x-2">
                          <span>Cat: {prod.catalogNumber}</span>
                          {prod.casNumber && <span>• CAS: {prod.casNumber}</span>}
                          {prod.purity && <span>• Purity: {prod.purity}</span>}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold text-slate-700 block">${prod.options[0].price.toFixed(2)}+</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded inline-block mt-1 ${prod.availability === 'ships-today' || prod.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {prod.availability === 'ships-today' ? 'Ships Today' : 'In Stock'}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-slate-500">
                    No products match "{searchQuery}".
                    <div 
                      onClick={() => {
                        setShowAutocomplete(false);
                        onNavigate('products', { search: searchQuery });
                      }}
                      className="text-brand-600 underline font-semibold mt-1 cursor-pointer"
                    >
                      Search other database index aliases
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick-links prompt */}
          {showAutocomplete && !searchQuery.trim() && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded shadow-xl p-4 z-50 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Recent Searches</h4>
                  <div className="space-y-1 text-sm text-slate-600">
                    <button onClick={() => { setSearchQuery('ethanol'); onNavigate('products', {search: 'ethanol'}); }} className="block hover:text-brand-600 text-left py-0.5">Ethanol Absolute</button>
                    <button onClick={() => { setSearchQuery('pbs tablets'); onNavigate('products', {search: 'pbs tablets'}); }} className="block hover:text-brand-600 text-left py-0.5">PBS Buffer Tablets</button>
                    <button onClick={() => { setSearchQuery('PES syringe filters'); onNavigate('products', {search: 'PES syringe filters'}); }} className="block hover:text-brand-600 text-left py-0.5">Syringe Filter PES</button>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Popular Searches</h4>
                  <div className="space-y-1 text-sm text-slate-600">
                    <button onClick={() => { setSearchQuery('64-17-5'); onNavigate('products', {search: '64-17-5'}); }} className="block hover:text-brand-600 text-left py-0.5">64-17-5 (Ethanol CAS)</button>
                    <button onClick={() => { setSearchQuery('Type 1 Water'); onNavigate('products', {search: 'Type 1 Water'}); }} className="block hover:text-brand-600 text-left py-0.5">Water Purification</button>
                    <button onClick={() => { setSearchQuery('DMEM'); onNavigate('products', {search: 'DMEM'}); }} className="block hover:text-brand-600 text-left py-0.5">DMEM Media</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. ACTIONS DESKTOP */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Comparison Page Link */}
          <button
            onClick={() => onNavigate('compare')}
            className={`p-2 hover:bg-slate-100 rounded relative ${compareList.length > 0 ? 'text-brand-600' : 'text-slate-500'}`}
            title="Product Comparison"
          >
            <Layers className="w-5.5 h-5.5" />
            {compareList.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-brand-600 text-white rounded-full text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center border border-white">
                {compareList.length}
              </span>
            )}
          </button>

          {/* Favorites List Link */}
          <button
            onClick={() => onNavigate('dashboard', { activeTab: 'Lists' })}
            className={`p-2 hover:bg-slate-100 rounded relative ${user?.favorites && user.favorites.length > 0 ? 'text-rose-500' : 'text-slate-500'}`}
            title="Bookmarked Products"
          >
            <Heart className="w-5.5 h-5.5 fill-current" />
            {user?.favorites && user.favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white rounded-full text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center border border-white">
                {user.favorites.length}
              </span>
            )}
          </button>

          {/* Shopping Cart */}
          <button
            onClick={() => onNavigate('cart')}
            className="flex items-center space-x-2 text-slate-700 hover:text-brand-600 p-2 hover:bg-slate-100 rounded relative"
          >
            <ShoppingCart className="w-5.5 h-5.5" />
            <div className="text-left leading-tight hidden lg:block">
              <span className="text-[10px] text-slate-400 block font-bold">SHOPPING CART</span>
              <span className="text-xs font-bold text-slate-700">{cartItemCount} items</span>
            </div>
            {cartItemCount > 0 && (
              <span className="md:block lg:hidden absolute -top-0.5 -right-0.5 bg-brand-600 text-white rounded-full text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center border border-white">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* User Account Portal */}
          <button
            onClick={() => {
              if (user?.role === 'Admin') {
                onNavigate('admin');
              } else {
                onNavigate('dashboard');
              }
            }}
            className="flex items-center space-x-2 text-slate-700 hover:text-brand-600 p-2 hover:bg-slate-100 rounded"
          >
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs uppercase">
              {user?.name.substring(0, 2)}
            </div>
            <div className="text-left leading-tight">
              <span className="text-[10px] text-slate-400 block font-bold">MY ACCOUNT</span>
              <span className="text-xs font-bold text-slate-700 truncate max-w-[120px] block">{user?.name}</span>
            </div>
          </button>
        </div>
      </div>

      {/* 5. MEGA MENU & NAVIGATION TABS */}
      <nav className="bg-slate-50 border-b border-slate-200 px-4 md:px-8 py-2 flex flex-wrap md:flex-row items-center md:space-x-8 text-sm font-semibold text-slate-700 relative">
        
        {/* PRODUCTS MEGA MENU TRIGGER */}
        <div
          className="relative py-1"
          onMouseEnter={() => setShowMegaMenu('products')}
          onMouseLeave={() => setShowMegaMenu(null)}
        >
          <button className={`hover:text-brand-600 flex items-center space-x-1 py-1.5 focus:outline-none ${showMegaMenu === 'products' ? 'text-brand-600' : ''}`}>
            <span>Products</span>
            <span className="text-[10px]">▼</span>
          </button>
          
          {showMegaMenu === 'products' && (
            <div className="absolute top-full left-0 mt-0 w-[580px] bg-white border border-slate-200 shadow-2xl rounded p-6 grid grid-cols-3 gap-6 text-left z-50">
              <div>
                <h3 className="text-xs font-bold text-brand-600 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2">Chemicals & Reagents</h3>
                <ul className="space-y-1.5 text-xs text-slate-600 font-normal">
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { category: 'Chemicals' }); }} className="hover:text-brand-600">Organic Solvents</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { search: 'acid' }); }} className="hover:text-brand-600">Acids & Bases</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { search: 'buffer' }); }} className="hover:text-brand-600">Buffers & Salts</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { category: 'Reagents' }); }} className="hover:text-brand-600">Synthesis Reagents</button></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold text-brand-600 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2">Life Science</h3>
                <ul className="space-y-1.5 text-xs text-slate-600 font-normal">
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Cell Culture' }); }} className="hover:text-brand-600">Cell Culture Media</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Genomics' }); }} className="hover:text-brand-600">PCR & qPCR Reagents</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Proteomics' }); }} className="hover:text-brand-600">Blotting Membranes</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { search: 'fbs' }); }} className="hover:text-brand-600">Animal Sera & FBS</button></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold text-brand-600 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2">Equipment & Filtration</h3>
                <ul className="space-y-1.5 text-xs text-slate-600 font-normal">
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { category: 'Filtration' }); }} className="hover:text-brand-600">Syringe Filters</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { category: 'Lab Equipment' }); }} className="hover:text-brand-600">Water Purifiers</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { search: 'pipette' }); }} className="hover:text-brand-600">Liquid Handling</button></li>
                  <li><button onClick={() => { setShowMegaMenu(null); onNavigate('products', { search: 'bag' }); }} className="hover:text-brand-600">Single-use Bioprocess Bags</button></li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* APPLICATIONS MENU */}
        <div
          className="relative py-1"
          onMouseEnter={() => setShowMegaMenu('applications')}
          onMouseLeave={() => setShowMegaMenu(null)}
        >
          <button className="hover:text-brand-600 flex items-center space-x-1 py-1.5 focus:outline-none">
            <span>Applications</span>
            <span className="text-[10px]">▼</span>
          </button>
          {showMegaMenu === 'applications' && (
            <div className="absolute top-full left-0 mt-0 w-52 bg-white border border-slate-200 shadow-xl rounded py-2 text-left z-50">
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Molecular Biology' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Molecular Biology</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Cell Culture' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Cell Biology & Culture</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Chromatography' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Chromatography (HPLC/GC)</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Spectroscopy' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Spectroscopy (UV-Vis/NMR)</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterApp: 'Bioprocessing' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Bioprocess Manufacturing</button>
            </div>
          )}
        </div>

        {/* INDUSTRIES MENU */}
        <div
          className="relative py-1"
          onMouseEnter={() => setShowMegaMenu('industries')}
          onMouseLeave={() => setShowMegaMenu(null)}
        >
          <button className="hover:text-brand-600 flex items-center space-x-1 py-1.5 focus:outline-none">
            <span>Industries</span>
            <span className="text-[10px]">▼</span>
          </button>
          {showMegaMenu === 'industries' && (
            <div className="absolute top-full left-0 mt-0 w-52 bg-white border border-slate-200 shadow-xl rounded py-2 text-left z-50">
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterIndustry: 'Pharmaceutical' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Pharmaceutical Companies</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterIndustry: 'Biotechnology' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Biotech Startups</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterIndustry: 'Academic Research' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Academic Laboratories</button>
              <button onClick={() => { setShowMegaMenu(null); onNavigate('products', { filterIndustry: 'Diagnostics' }); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-normal">Clinical & Diagnostics</button>
            </div>
          )}
        </div>

        {/* OTHER NAV TABS */}
        <button onClick={() => onNavigate('quick-order')} className={`hover:text-brand-600 py-1.5 ${currentPage === 'quick-order' ? 'text-brand-600 border-b-2 border-brand-600' : ''}`}>
          Quick Order
        </button>
        
        <button onClick={() => onNavigate('knowledge-hub')} className={`hover:text-brand-600 py-1.5 ${currentPage === 'knowledge-hub' ? 'text-brand-600 border-b-2 border-brand-600' : ''}`}>
          Knowledge Center
        </button>

        <button onClick={() => onNavigate('support')} className={`hover:text-brand-600 py-1.5 ${currentPage === 'support' ? 'text-brand-600 border-b-2 border-brand-600' : ''}`}>
          Support & Services
        </button>

        <div className="hidden lg:flex items-center space-x-1.5 ml-auto text-xs bg-brand-50 text-brand-700 px-3 py-1 rounded border border-brand-100">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="font-semibold text-[11px]">B2B Partner Pricing Active</span>
        </div>
      </nav>
    </header>
  );
};
