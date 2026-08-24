import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Compare } from './pages/Compare';
import { QuickOrder } from './pages/QuickOrder';
import { RFQ } from './pages/RFQ';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Dashboard } from './pages/Dashboard';
import { Support } from './pages/Support';
import { KnowledgeHub } from './pages/KnowledgeHub';
import { AdminCMS } from './pages/AdminCMS';
import { useStore } from './state/StoreContext';

function App() {
  const { user } = useStore();
  const [route, setRoute] = useState<{ page: string; params: any }>({ page: 'home', params: {} });

  const handleNavigate = (page: string, params: any = {}) => {
    setRoute({ page, params });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Keep route synced if role changes (e.g. switching to Admin persona triggers Admin Panel view)
  useEffect(() => {
    if ((user?.role as string) === 'Admin') {
      setRoute({ page: 'admin', params: {} });
    } else if (route.page === 'admin' && (user?.role as string) !== 'Admin') {
      setRoute({ page: 'dashboard', params: {} });
    }
  }, [user?.role]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'products':
        return (
          <Products
            key={JSON.stringify(route.params)}
            initialSearch={route.params?.search || ''}
            initialCategory={route.params?.category || ''}
            initialFilterApp={route.params?.filterApp || ''}
            initialFilterIndustry={route.params?.filterIndustry || ''}
            initialFilterCas={route.params?.filterCas || ''}
            initialFilterShipsToday={route.params?.filterShipsToday || false}
            onNavigate={handleNavigate}
          />
        );
      case 'pdp':
        return <ProductDetail productId={route.params?.productId} onNavigate={handleNavigate} />;
      case 'compare':
        return <Compare onNavigate={handleNavigate} />;
      case 'quick-order':
        return <QuickOrder onNavigate={handleNavigate} />;
      case 'rfq':
        return <RFQ onNavigate={handleNavigate} />;
      case 'cart':
        return <Cart onNavigate={handleNavigate} />;
      case 'checkout':
        return <Checkout onNavigate={handleNavigate} />;
      case 'dashboard':
        return (
          <Dashboard
            initialTab={route.params?.activeTab || 'Dashboard'}
            highlightLot={route.params?.highlightLot || ''}
            onNavigate={handleNavigate}
          />
        );
      case 'support':
        return (
          <Support
            initialSdsQuery={route.params?.sdsQuery || ''}
            onNavigate={handleNavigate}
          />
        );
      case 'knowledge-hub':
        return <KnowledgeHub onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminCMS onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header currentPage={route.page} onNavigate={handleNavigate} />
      <div className="flex-grow">
        {renderPage()}
      </div>
      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}

export default App;
