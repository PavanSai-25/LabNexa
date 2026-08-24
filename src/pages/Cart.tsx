import React from 'react';
import { ShoppingCart, Trash2, ArrowRight, Layers, FileText, Plus, Minus, Download, HelpCircle, Truck } from 'lucide-react';
import { useStore } from '../state/StoreContext';

interface CartProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Cart: React.FC<CartProps> = ({ onNavigate }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const subtotal = cart.reduce((sum, item) => sum + item.option.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% flat
  const shipping = subtotal > 500 ? 0 : 25; // Free over $500
  const total = subtotal + tax + shipping;

  const handleExportCartCsv = () => {
    // Generate CSV contents
    const headers = 'Catalog SKU,Product Name,Packaging Size,Quantity,Unit Price,Subtotal\n';
    const rows = cart.map(item => 
      `"${item.option.sku}","${item.product.name}","${item.option.size}",${item.quantity},${item.option.price.toFixed(2)},${(item.option.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'labnexa_cart_export.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Shopping Cart</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        <div className="border-b border-slate-200 pb-3 mb-8">
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
            <ShoppingCart className="w-6 h-6 text-brand-600" />
            <span>Laboratory Cart Review</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">Review items, quantities, and delivery schedules before routing to procurement.</p>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: ITEMS LIST (Col-span 8) */}
            <div className="lg:col-span-8 flex flex-col space-y-4">
              
              <div className="bg-white border border-slate-200 rounded overflow-hidden">
                <table className="w-full text-xs text-slate-700 border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 border-b border-slate-200 font-bold">
                      <th className="p-4 text-left w-1/2">Product Details</th>
                      <th className="p-4 text-center">Dispatch Lead Time</th>
                      <th className="p-4 text-center">Quantity</th>
                      <th className="p-4 text-right">Price</th>
                      <th className="p-4 text-right w-24">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      const itemSubtotal = item.option.price * item.quantity;
                      return (
                        <tr key={item.option.sku} className="border-b border-slate-200 last:border-0 hover:bg-slate-50/50">
                          {/* Product Details */}
                          <td className="p-4 align-top">
                            <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1 py-0.2 border rounded uppercase">
                              {item.product.brand}
                            </span>
                            <h3 className="font-extrabold text-sm text-slate-900 mt-1.5 hover:text-brand-600 transition-colors cursor-pointer" onClick={() => onNavigate('pdp', { productId: item.product.id })}>
                              {item.product.name}
                            </h3>
                            <div className="text-[10px] text-slate-400 mt-1 flex space-x-2">
                              <span>SKU: {item.option.sku}</span>
                              <span>• Size: {item.option.size}</span>
                            </div>
                            
                            {/* Remove button */}
                            <button
                              onClick={() => removeFromCart(item.option.sku)}
                              className="text-[10px] text-slate-400 hover:text-rose-600 font-bold flex items-center space-x-0.5 mt-2.5"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </td>

                          {/* Lead time */}
                          <td className="p-4 text-center align-middle">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-medium inline-block ${item.product.availability === 'ships-today' || item.product.availability === 'in-stock' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                              {item.product.availability === 'ships-today' ? 'Ships Today' : '1-3 Days'}
                            </span>
                          </td>

                          {/* Quantity selector */}
                          <td className="p-4 text-center align-middle">
                            <div className="flex border border-slate-300 rounded overflow-hidden w-20 mx-auto bg-white">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.option.sku, item.quantity - 1)}
                                className="px-1.5 py-0.5 bg-slate-100 hover:bg-slate-200 border-r border-slate-300 font-bold"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-xs font-bold leading-6">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.option.sku, item.quantity + 1)}
                                className="px-1.5 py-0.5 bg-slate-100 hover:bg-slate-200 border-l border-slate-300 font-bold"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Unit Rate */}
                          <td className="p-4 text-right align-middle font-mono text-slate-600">
                            ${item.option.price.toFixed(2)}
                          </td>

                          {/* Line Subtotal */}
                          <td className="p-4 text-right align-middle font-mono font-bold text-slate-800">
                            ${itemSubtotal.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* CSV Export & Clear Actions */}
              <div className="flex justify-between items-center bg-white border border-slate-200 p-4 rounded text-xs">
                <button
                  onClick={handleExportCartCsv}
                  className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-4 py-2 rounded shadow-sm transition-all flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4 text-brand-600" />
                  <span>Export Cart (CSV / ERP format)</span>
                </button>

                <button
                  onClick={clearCart}
                  className="text-slate-400 hover:text-rose-600 font-bold"
                >
                  Clear Cart
                </button>
              </div>

            </div>

            {/* RIGHT COLUMN: COST CALC & CHECKOUT ACTIONS (Col-span 4) */}
            <div className="lg:col-span-4 flex flex-col space-y-6">
              <div className="bg-white border border-slate-200 rounded p-5 shadow-sm text-xs text-slate-600">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Summary</h3>
                
                <div className="space-y-2 border-b border-slate-100 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span>Items Subtotal:</span>
                    <span className="font-mono font-bold text-slate-850">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (8%):</span>
                    <span className="font-mono">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Charges:</span>
                    {shipping === 0 ? (
                      <span className="text-emerald-600 font-bold uppercase">FREE Shipping</span>
                    ) : (
                      <span className="font-mono">${shipping.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm mb-6">
                  <span className="font-bold text-slate-800">Order Total:</span>
                  <span className="font-mono font-extrabold text-slate-900 text-lg">${total.toFixed(2)}</span>
                </div>

                {/* PROCEED BUTTONS */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => onNavigate('checkout')}
                    className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs py-2.5 rounded text-center transition-colors border border-brand-600 shadow-sm flex items-center justify-center space-x-1.5"
                  >
                    <span>Proceed to B2B Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigate('rfq')}
                    className="w-full bg-slate-900 hover:bg-slate-850 text-white font-semibold text-xs py-2.5 rounded text-center transition-colors border border-slate-900 flex items-center justify-center space-x-1.5"
                  >
                    <Layers className="w-4 h-4 text-brand-400" />
                    <span>Request Custom Quote (RFQ)</span>
                  </button>
                </div>

                {/* Free Shipping thresholds indicator */}
                {subtotal < 500 && (
                  <p className="text-[10px] text-slate-400 mt-4 leading-relaxed text-center">
                    Add <strong>${(500 - subtotal).toFixed(2)}</strong> more to qualify for Free standard shipping!
                  </p>
                )}

              </div>
            </div>

          </div>
        ) : (
          /* EMPTY CART VIEW */
          <div className="bg-white border border-slate-200 rounded p-16 text-center max-w-xl mx-auto flex flex-col items-center shadow-sm">
            <ShoppingCart className="w-16 h-16 text-slate-200 mb-4" />
            <h2 className="text-lg font-extrabold text-slate-800 tracking-tight font-sans">Laboratory Cart is Empty</h2>
            <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
              Queue products to compile pricing and lead estimates before transferring to your department's procurement desk.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => onNavigate('products')}
                className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-2.5 rounded shadow transition-all border border-brand-600"
              >
                Browse Product Catalog
              </button>
              <button
                onClick={() => onNavigate('quick-order')}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-6 py-2.5 rounded shadow-sm transition-all"
              >
                Quick SKU Order Grid
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
