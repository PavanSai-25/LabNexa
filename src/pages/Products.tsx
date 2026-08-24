import React, { useState, useEffect } from 'react';
import { LayoutGrid, List, Filter, Heart, ArrowUpDown, Info, Check, ShieldAlert, Truck, ChevronRight } from 'lucide-react';
import { useStore } from '../state/StoreContext';
import { Product, products } from '../data/products';

interface ProductsProps {
  initialSearch?: string;
  initialCategory?: string;
  initialFilterApp?: string;
  initialFilterIndustry?: string;
  initialFilterCas?: string;
  initialFilterShipsToday?: boolean;
  onNavigate: (page: string, params?: any) => void;
}

export const Products: React.FC<ProductsProps> = ({
  initialSearch = '',
  initialCategory = '',
  initialFilterApp = '',
  initialFilterIndustry = '',
  initialFilterCas = '',
  initialFilterShipsToday = false,
  onNavigate
}) => {
  const { addToCart, addToCompare, compareList, removeFromCompare, toggleFavorite, user } = useStore();

  // Search and general state
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [searchWithin, setSearchWithin] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  
  // Advanced Filter state
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [onlyShipsToday, setOnlyShipsToday] = useState(initialFilterShipsToday);
  const [casFilter, setCasFilter] = useState(initialFilterCas);
  const [appFilter, setAppFilter] = useState(initialFilterApp);
  const [indFilter, setIndFilter] = useState(initialFilterIndustry);
  
  // Layout and Sorting state
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [sortOption, setSortOption] = useState<'default' | 'price-low' | 'price-high' | 'purity-high'>('default');

  // Option sku selection for each product card
  const [selectedSkus, setSelectedSkus] = useState<{ [prodId: string]: string }>({});

  // Reset local state if initial values change
  useEffect(() => {
    setSearchQuery(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setAppFilter(initialFilterApp);
  }, [initialFilterApp]);

  useEffect(() => {
    setIndFilter(initialFilterIndustry);
  }, [initialFilterIndustry]);

  useEffect(() => {
    setCasFilter(initialFilterCas);
  }, [initialFilterCas]);

  // Initializing selected skus
  useEffect(() => {
    const initialSkus: { [prodId: string]: string } = {};
    products.forEach(p => {
      initialSkus[p.id] = p.options[0].sku;
    });
    setSelectedSkus(initialSkus);
  }, []);

  // Unique list of grades and brands from products for filter lists
  const availableBrands = Array.from(new Set(products.map(p => p.brand)));
  const availableGrades = Array.from(new Set(products.filter(p => p.grade).map(p => p.grade as string)));
  const availableStates = Array.from(new Set(products.map(p => p.physicalState)));

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleGradeChange = (grade: string) => {
    setSelectedGrades(prev => 
      prev.includes(grade) ? prev.filter(g => g !== grade) : [...prev, grade]
    );
  };

  const handleStateChange = (state: string) => {
    setSelectedStates(prev => 
      prev.includes(state) ? prev.filter(s => s !== state) : [...prev, state]
    );
  };

  const handleSkuChange = (productId: string, sku: string) => {
    setSelectedSkus(prev => ({ ...prev, [productId]: sku }));
  };

  const handleAddToCart = (product: Product) => {
    const sku = selectedSkus[product.id] || product.options[0].sku;
    addToCart(product, sku, 1);
  };

  const handleCompareToggle = (product: Product) => {
    const isInCompare = compareList.some(p => p.id === product.id);
    if (isInCompare) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSearchWithin('');
    setSelectedCategory('');
    setSelectedBrands([]);
    setSelectedGrades([]);
    setSelectedStates([]);
    setOnlyShipsToday(false);
    setCasFilter('');
    setAppFilter('');
    setIndFilter('');
  };

  // 1. FILTER ENGINE
  const filteredProducts = products.filter(p => {
    // Search query matching (Name, CAS, Catalog ID, Synonyms)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const nameMatch = p.name.toLowerCase().includes(q);
      const catMatch = p.catalogNumber.toLowerCase().includes(q);
      const casMatch = p.casNumber?.toLowerCase().includes(q) || false;
      const synonymMatch = p.synonyms?.some(syn => syn.toLowerCase().includes(q)) || false;
      const formulaMatch = p.formula?.toLowerCase().includes(q) || false;
      
      if (!nameMatch && !catMatch && !casMatch && !synonymMatch && !formulaMatch) {
        return false;
      }
    }

    // Search Within Results
    if (searchWithin.trim()) {
      const qw = searchWithin.toLowerCase().trim();
      if (!p.name.toLowerCase().includes(qw) && !p.description.toLowerCase().includes(qw) && !p.catalogNumber.toLowerCase().includes(qw)) {
        return false;
      }
    }

    // Category
    if (selectedCategory && p.category !== selectedCategory && p.subCategory !== selectedCategory) {
      return false;
    }

    // CAS direct filter
    if (casFilter && p.casNumber !== casFilter) {
      return false;
    }

    // Application filter
    if (appFilter && !p.applications.includes(appFilter)) {
      return false;
    }

    // Industry filter
    if (indFilter && !p.industries.includes(indFilter)) {
      return false;
    }

    // Brand
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
      return false;
    }

    // Grades
    if (selectedGrades.length > 0 && (!p.grade || !selectedGrades.includes(p.grade))) {
      return false;
    }

    // Physical States
    if (selectedStates.length > 0 && !selectedStates.includes(p.physicalState)) {
      return false;
    }

    // Ships Today
    if (onlyShipsToday && !p.shippingToday) {
      return false;
    }

    return true;
  });

  // 2. SORTING ENGINE
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low') {
      return a.options[0].price - b.options[0].price;
    }
    if (sortOption === 'price-high') {
      return b.options[0].price - a.options[0].price;
    }
    if (sortOption === 'purity-high') {
      const getPurityVal = (p: Product) => {
        if (!p.purity) return 0;
        const num = parseFloat(p.purity.replace(/[^\d.]/g, ''));
        return isNaN(num) ? 0 : num;
      };
      return getPurityVal(b) - getPurityVal(a);
    }
    return 0; // default (order in array)
  });

  const activeFiltersCount = 
    (selectedCategory ? 1 : 0) +
    selectedBrands.length +
    selectedGrades.length +
    selectedStates.length +
    (onlyShipsToday ? 1 : 0) +
    (casFilter ? 1 : 0) +
    (appFilter ? 1 : 0) +
    (indFilter ? 1 : 0);

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => handleClearAllFilters()} className="hover:underline">Catalog</button>
          {selectedCategory && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-slate-700">{selectedCategory}</span>
            </>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FILTERS (Col-span 3) */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded p-5 self-start">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
            <h3 className="font-bold text-slate-800 flex items-center space-x-2 text-sm uppercase tracking-wider">
              <Filter className="w-4 h-4 text-brand-600" />
              <span>Advanced Filters</span>
            </h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={handleClearAllFilters}
                className="text-[11px] text-brand-600 hover:text-brand-500 font-bold underline"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Quick Info Alerts */}
          {onlyShipsToday && (
            <div className="mb-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded p-2.5 text-xs flex items-center space-x-2">
              <Truck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Filtering same-day shipping catalog items.</span>
            </div>
          )}

          {/* Category List */}
          <div className="mb-6">
            <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Category</h4>
            <div className="space-y-1 text-xs">
              {['Chemicals', 'Reagents', 'Life Science', 'Analytical', 'Filtration', 'Lab Equipment'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(prev => prev === cat ? '' : cat)}
                  className={`w-full text-left px-2.5 py-1.5 rounded transition-colors ${selectedCategory === cat ? 'bg-brand-50 text-brand-700 font-bold border-l-2 border-brand-600' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Ships Today Toggle */}
          <div className="mb-6 border-t border-slate-100 pt-4">
            <label className="flex items-center space-x-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyShipsToday}
                onChange={(e) => setOnlyShipsToday(e.target.checked)}
                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-4 h-4"
              />
              <span className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Ships Today (Same-Day)</span>
              </span>
            </label>
          </div>

          {/* CAS Number Filter indicator */}
          {casFilter && (
            <div className="mb-6 border-t border-slate-100 pt-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">CAS Registry</h4>
              <div className="bg-brand-50 border border-brand-100 rounded px-3 py-1.5 text-xs text-brand-800 flex justify-between items-center">
                <span>CAS: <strong>{casFilter}</strong></span>
                <button onClick={() => setCasFilter('')} className="text-slate-400 hover:text-slate-700">✕</button>
              </div>
            </div>
          )}

          {/* Workflow/App filter indicator */}
          {appFilter && (
            <div className="mb-6 border-t border-slate-100 pt-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Workflow Application</h4>
              <div className="bg-blue-50 border border-blue-100 rounded px-3 py-1.5 text-xs text-blue-800 flex justify-between items-center">
                <span className="truncate">App: <strong>{appFilter}</strong></span>
                <button onClick={() => setAppFilter('')} className="text-slate-400 hover:text-slate-700">✕</button>
              </div>
            </div>
          )}

          {/* Brands Filter List */}
          <div className="mb-6 border-t border-slate-100 pt-4">
            <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Brands</h4>
            <div className="space-y-2 max-h-36 overflow-y-auto custom-scrollbar">
              {availableBrands.map((brand) => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer select-none text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Grades Filter List */}
          <div className="mb-6 border-t border-slate-100 pt-4">
            <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Purity Grade</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
              {availableGrades.map((grade) => (
                <label key={grade} className="flex items-center space-x-2 cursor-pointer select-none text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={selectedGrades.includes(grade)}
                    onChange={() => handleGradeChange(grade)}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                  />
                  <span>{grade}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Physical States */}
          <div className="mb-4 border-t border-slate-100 pt-4">
            <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Physical State</h4>
            <div className="space-y-2">
              {availableStates.map((state) => (
                <label key={state} className="flex items-center space-x-2 cursor-pointer select-none text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={selectedStates.includes(state)}
                    onChange={() => handleStateChange(state)}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                  />
                  <span>{state}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT COLUMN: SEARCH BAR, LISTINGS (Col-span 9) */}
        <main className="lg:col-span-9 flex flex-col space-y-6">
          
          {/* Header Row: Statistics & Views controls */}
          <div className="bg-white border border-slate-200 rounded p-4 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center md:space-x-4 w-full md:w-auto">
              <span className="text-sm font-semibold text-slate-700 mr-auto md:mr-0">
                Found <strong>{sortedProducts.length}</strong> matching products
              </span>
              
              {/* Search Within results */}
              <input
                type="text"
                placeholder="Search within these results..."
                value={searchWithin}
                onChange={(e) => setSearchWithin(e.target.value)}
                className="w-full md:w-56 px-3 py-1.5 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500 bg-slate-50 placeholder-slate-400 mt-2.5 md:mt-0"
              />
            </div>

            <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
              {/* Sorting */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400 font-bold flex items-center space-x-1">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Sort By:</span>
                </span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="bg-slate-50 border border-slate-300 rounded text-xs px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-brand-500"
                >
                  <option value="default">Database Order</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="purity-high">Purity Level</option>
                </select>
              </div>

              {/* Grid / List toggle */}
              <div className="flex border border-slate-300 rounded overflow-hidden">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-brand-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'}`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-brand-600 text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'}`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ACTIVE FILTER STRIPS */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs bg-slate-100 p-2.5 rounded border border-slate-200">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Active Filters:</span>
              {selectedCategory && (
                <span className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>Cat: {selectedCategory}</span>
                  <button onClick={() => setSelectedCategory('')} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              )}
              {onlyShipsToday && (
                <span className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>Ships Today</span>
                  <button onClick={() => setOnlyShipsToday(false)} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              )}
              {casFilter && (
                <span className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>CAS: {casFilter}</span>
                  <button onClick={() => setCasFilter('')} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              )}
              {appFilter && (
                <span className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>App: {appFilter}</span>
                  <button onClick={() => setAppFilter('')} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              )}
              {indFilter && (
                <span className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>Industry: {indFilter}</span>
                  <button onClick={() => setIndFilter('')} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              )}
              {selectedBrands.map(b => (
                <span key={b} className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>Brand: {b}</span>
                  <button onClick={() => handleBrandChange(b)} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              ))}
              {selectedGrades.map(g => (
                <span key={g} className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>{g}</span>
                  <button onClick={() => handleGradeChange(g)} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              ))}
              {selectedStates.map(s => (
                <span key={s} className="bg-white border border-slate-300 rounded px-2.5 py-0.5 text-slate-700 flex items-center space-x-1">
                  <span>{s}</span>
                  <button onClick={() => handleStateChange(s)} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
                </span>
              ))}
              <button
                onClick={handleClearAllFilters}
                className="text-[10px] text-brand-600 font-bold hover:underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* 3. PRODUCT LISTINGS CONTAINER */}
          {sortedProducts.length > 0 ? (
            <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-3 gap-6" : "space-y-4"}>
              {sortedProducts.map((prod) => {
                const activeSku = selectedSkus[prod.id] || prod.options[0].sku;
                const activeOption = prod.options.find(o => o.sku === activeSku) || prod.options[0];
                const isItemCompared = compareList.some(p => p.id === prod.id);
                const isFavorite = user?.favorites.includes(prod.id);

                if (viewMode === 'grid') {
                  {/* GRID CARD LAYOUT */}
                  return (
                    <div
                      key={prod.id}
                      className="bg-white border border-slate-200 hover:border-brand-500 rounded hover:shadow-lg transition-all flex flex-col p-4 relative"
                    >
                      {/* Top flags */}
                      <div className="flex justify-between items-start mb-2.5">
                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${prod.brand === 'AuraChem' ? 'bg-brand-50 text-brand-700 border border-brand-100' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                          {prod.brand}
                        </span>
                        
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => toggleFavorite(prod.id)}
                            className={`p-1 rounded-full hover:bg-slate-50 ${isFavorite ? 'text-rose-500' : 'text-slate-400'}`}
                          >
                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Title & CAS */}
                      <div className="flex-grow cursor-pointer" onClick={() => onNavigate('pdp', { productId: prod.id })}>
                        <h3 className="font-extrabold text-sm text-slate-800 line-clamp-2 hover:text-brand-600 transition-colors">
                          {prod.name}
                        </h3>
                        <p className="text-[10px] text-slate-500 mt-1 flex space-x-2">
                          <span>Cat: <strong>{prod.catalogNumber}</strong></span>
                          {prod.casNumber && <span>• CAS: <strong>{prod.casNumber}</strong></span>}
                        </p>
                        
                        {/* Specifications brief */}
                        <div className="bg-slate-50 rounded p-2 text-[10px] text-slate-600 mt-3 border border-slate-100 space-y-1">
                          {prod.purity && <div>Purity: <strong className="text-slate-800">{prod.purity}</strong></div>}
                          {prod.grade && <div>Grade: <strong className="text-slate-800">{prod.grade}</strong></div>}
                          {prod.formula && <div>Formula: <code className="text-[9px]">{prod.formula}</code></div>}
                        </div>
                      </div>

                      {/* Footer buying actions */}
                      <div className="mt-4 border-t border-slate-100 pt-3">
                        
                        {/* Size selector dropdown */}
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[11px] text-slate-400 uppercase font-bold">Packaging:</span>
                          <select
                            value={activeSku}
                            onChange={(e) => handleSkuChange(prod.id, e.target.value)}
                            className="bg-slate-50 border border-slate-300 rounded text-xs px-1.5 py-0.5 text-slate-700 focus:outline-none"
                          >
                            {prod.options.map(opt => (
                              <option key={opt.sku} value={opt.sku}>{opt.size} - ${opt.price.toFixed(2)}</option>
                            ))}
                          </select>
                        </div>

                        {/* Cost & Shipping */}
                        <div className="flex justify-between items-end mb-3">
                          <div>
                            <span className="text-slate-400 text-[9px] block uppercase font-bold">Price</span>
                            <span className="font-extrabold text-lg text-slate-800">${activeOption.price.toFixed(2)}</span>
                          </div>
                          
                          <span className={`text-[10px] px-2 py-0.5 rounded font-medium flex items-center space-x-1 ${prod.availability === 'ships-today' || prod.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                            {prod.availability === 'ships-today' && <Truck className="w-3.5 h-3.5 mr-0.5" />}
                            <span>{prod.availability === 'ships-today' ? 'Ships Today' : '1-3 Days'}</span>
                          </span>
                        </div>

                        {/* Compare toggle */}
                        <div className="mb-2">
                          <label className="flex items-center space-x-1.5 cursor-pointer text-[10px] text-slate-500 font-bold select-none">
                            <input
                              type="checkbox"
                              checked={isItemCompared}
                              onChange={() => handleCompareToggle(prod)}
                              className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3 h-3"
                            />
                            <span>Compare Specifications</span>
                          </label>
                        </div>

                        {/* Add button */}
                        <button
                          onClick={() => handleAddToCart(prod)}
                          className="w-full bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold py-2 rounded text-center transition-colors border border-brand-600"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  );
                } else {
                  {/* LIST CARD LAYOUT (B2B Spec Sheet style) */}
                  return (
                    <div
                      key={prod.id}
                      className="bg-white border border-slate-200 rounded p-5 flex flex-col md:flex-row hover:shadow-md hover:border-brand-500 transition-all text-left"
                    >
                      {/* Brand label & Product brief */}
                      <div className="flex-grow md:max-w-[55%]">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded border ${prod.brand === 'AuraChem' ? 'bg-brand-50 text-brand-700 border-brand-100' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                            {prod.brand}
                          </span>
                          <span className="text-[10px] text-slate-400">P/N: {prod.catalogNumber}</span>
                          {prod.casNumber && <span className="text-[10px] text-slate-400">CAS: {prod.casNumber}</span>}
                        </div>
                        
                        <h3 
                          onClick={() => onNavigate('pdp', { productId: prod.id })}
                          className="font-extrabold text-base text-slate-800 mt-1 cursor-pointer hover:text-brand-600 transition-colors"
                        >
                          {prod.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                          {prod.description}
                        </p>

                        {/* Technical Properties Grid */}
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs bg-slate-50 p-2 rounded border border-slate-100 max-w-lg">
                          {prod.formula && <span>Formula: <code className="text-slate-800 font-bold bg-slate-200/50 px-1 py-0.2 rounded">{prod.formula}</code></span>}
                          {prod.purity && <span>Purity: <strong className="text-slate-700">{prod.purity}</strong></span>}
                          {prod.grade && <span>Grade: <strong className="text-slate-700">{prod.grade}</strong></span>}
                          {prod.molecularWeight && <span>MW: <strong className="text-slate-700">{prod.molecularWeight} g/mol</strong></span>}
                        </div>
                      </div>

                      {/* Packaging selection columns */}
                      <div className="border-t border-slate-100 md:border-t-0 md:border-l border-slate-200 mt-4 md:mt-0 pt-4 md:pt-0 md:pl-6 flex flex-col md:flex-row md:items-center justify-between flex-grow">
                        
                        <div className="flex flex-col space-y-2.5">
                          {/* Size Selection */}
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Select Packaging</span>
                            <select
                              value={activeSku}
                              onChange={(e) => handleSkuChange(prod.id, e.target.value)}
                              className="bg-slate-50 border border-slate-300 rounded text-xs px-2.5 py-1 text-slate-700 focus:outline-none focus:border-brand-500"
                            >
                              {prod.options.map(opt => (
                                <option key={opt.sku} value={opt.sku}>{opt.size} - ${opt.price.toFixed(2)}</option>
                              ))}
                            </select>
                          </div>

                          {/* Compare toggle */}
                          <div>
                            <label className="flex items-center space-x-1.5 cursor-pointer text-xs text-slate-500 font-medium select-none">
                              <input
                                type="checkbox"
                                checked={isItemCompared}
                                onChange={() => handleCompareToggle(prod)}
                                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                              />
                              <span>Compare Specifications</span>
                            </label>
                          </div>
                        </div>

                        {/* Cost & Shipping column */}
                        <div className="flex flex-row md:flex-col md:items-end justify-between items-center mt-4 md:mt-0">
                          <div className="text-left md:text-right leading-tight mb-2">
                            <span className="text-[9px] text-slate-400 block font-bold uppercase">Contract Rate</span>
                            <span className="text-xl font-extrabold text-slate-800">${activeOption.price.toFixed(2)}</span>
                          </div>

                          <div className="flex flex-col items-end space-y-2">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-medium flex items-center space-x-1 ${prod.availability === 'ships-today' || prod.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                              {prod.availability === 'ships-today' && <Truck className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />}
                              <span>{prod.availability === 'ships-today' ? 'Ships Today' : '1-3 Days'}</span>
                            </span>

                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => toggleFavorite(prod.id)}
                                className={`p-1.5 rounded border border-slate-200 hover:bg-slate-50 ${isFavorite ? 'text-rose-500 bg-rose-50 border-rose-200' : 'text-slate-400 bg-white'}`}
                                title="Add to favorites"
                              >
                                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                              </button>
                              
                              <button
                                onClick={() => handleAddToCart(prod)}
                                className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2 rounded transition-colors border border-brand-600 shadow-sm"
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                }
              })}
            </div>
          ) : (
            /* NO RESULTS STATE */
            <div className="bg-white border border-slate-200 rounded p-12 text-center flex flex-col items-center">
              <ShieldAlert className="w-12 h-12 text-amber-500 mb-4" />
              <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">No Exact Matches Found</h2>
              <p className="text-xs text-slate-500 mt-2 max-w-md">
                We couldn't find matches for "{searchQuery || searchWithin}" in our chemical catalog. Please review your entries or try lookup alternates.
              </p>
              
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleClearAllFilters}
                  className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-5 py-2.5 rounded transition-all"
                >
                  Browse Full Catalog
                </button>
                <button
                  onClick={() => onNavigate('support')}
                  className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-5 py-2.5 rounded transition-all"
                >
                  Contact Technical Support
                </button>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6 w-full max-w-lg text-left">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Search Suggestions</h4>
                <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1.5">
                  <li>Verify compound spelling or synonyms (e.g. <strong>EtOH</strong> instead of <strong>ethanol absolute</strong>).</li>
                  <li>Search using the **CAS Registry Number** (e.g. `64-17-5` for ethanol).</li>
                  <li>Check if the alphanumeric catalog number requires hyphen formatting.</li>
                  <li>Verify molecular formulas or sub-grade classifications.</li>
                </ul>
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
