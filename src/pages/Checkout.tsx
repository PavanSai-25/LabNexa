import React, { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, FileText, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../state/StoreContext';

interface CheckoutProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const { cart, submitOrder, user } = useStore();
  
  // Checkout flow step
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  // Address and payment states
  const [shippingAddr, setShippingAddr] = useState(user?.shippingAddress || '');
  const [billingAddr, setBillingAddr] = useState(user?.billingAddress || '');
  const [taxId, setTaxId] = useState(user?.taxId || '');
  const [poNumber, setPoNumber] = useState('PO-2026-X8341');
  const [paymentMethod, setPaymentMethod] = useState<'PO' | 'CC'>('PO');

  const [ccNum, setCcNum] = useState('4111 2222 3333 4444');
  const [ccExpiry, setCcExpiry] = useState('12/28');
  const [ccCvv, setCcCvv] = useState('123');

  const subtotal = cart.reduce((sum, item) => sum + item.option.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + tax + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingAddr.trim() || !billingAddr.trim()) {
      alert('Please fill out shipping and billing addresses.');
      return;
    }
    
    // Submit order using context state
    const orderId = submitOrder(
      paymentMethod === 'PO' ? poNumber : '',
      paymentMethod === 'PO',
      shippingAddr
    );
    setPlacedOrderId(orderId);
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
        <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex items-center space-x-2">
            <span>Home</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Checkout</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-700">Order Placed</span>
          </div>
        </div>

        <div className="max-w-xl mx-auto px-4 py-16 text-center flex flex-col items-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-600 mb-4" />
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Institutional Order Placed</h1>
          <p className="text-xs text-slate-500 mt-2 max-w-sm">
            Your transaction has been approved. The order was created under tracking ID **{placedOrderId}**.
          </p>

          <div className="mt-6 border border-slate-200 bg-white p-5 rounded text-xs text-left w-full shadow-sm space-y-2 text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-400">Order ID:</span>
              <span className="font-bold font-mono text-slate-800">{placedOrderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Billing Terms:</span>
              <span className="font-bold text-slate-800">{paymentMethod === 'PO' ? 'Net-30 Invoice' : 'Credit Card'}</span>
            </div>
            {paymentMethod === 'PO' && (
              <div className="flex justify-between">
                <span className="text-slate-400">PO Number:</span>
                <span className="font-bold font-mono text-slate-800">{poNumber}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-400">Estimated Delivery:</span>
              <span className="font-bold text-slate-800">September 02, 2026 (7 days)</span>
            </div>
            <div className="border-t border-slate-100 pt-2.5 mt-2 flex justify-between font-bold text-sm text-slate-900">
              <span>Total Amount invoiced:</span>
              <span className="font-mono text-brand-650">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-6 py-2.5 rounded transition-all"
            >
              Go to Account Orders
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-6 py-2.5 rounded transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('cart')} className="hover:underline">Cart</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Checkout</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: CHECKOUT FORM (Col-span 8) */}
        <main className="lg:col-span-8 bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col space-y-6">
          <div className="border-b border-slate-150 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Procurement & Billing Details</h2>
            <p className="text-xs text-slate-500 mt-1">Review shipping schedules and complete PO indexing details.</p>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-6">
            
            {/* Delivery address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Shipping & Receiving Address *</label>
              <textarea
                rows={2}
                required
                value={shippingAddr}
                onChange={(e) => setShippingAddr(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
              ></textarea>
            </div>

            {/* Billing address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Billing / Accounts Payable Address *</label>
              <textarea
                rows={2}
                required
                value={billingAddr}
                onChange={(e) => setBillingAddr(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
              ></textarea>
            </div>

            {/* Tax coordinate */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tax Exemption / GSTIN Registration (If applicable)</label>
              <input
                type="text"
                value={taxId}
                onChange={(e) => setTaxId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            {/* Payment Method B2B tabs */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-4">
                
                {/* PO Option */}
                <div
                  onClick={() => setPaymentMethod('PO')}
                  className={`border rounded p-4 cursor-pointer select-none text-xs flex items-start space-x-3 ${paymentMethod === 'PO' ? 'border-brand-600 bg-brand-50/20 font-bold' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <input
                    type="radio"
                    name="pay-method"
                    checked={paymentMethod === 'PO'}
                    onChange={() => setPaymentMethod('PO')}
                    className="text-brand-600 focus:ring-brand-500 w-4 h-4 mt-0.5"
                  />
                  <div>
                    <span className="text-slate-800 font-bold block">Purchase Order Invoice (Net-30)</span>
                    <span className="text-[10px] text-slate-400 font-normal mt-0.5 block">Bill institutional account post-dispatch.</span>
                  </div>
                </div>

                {/* CC Option */}
                <div
                  onClick={() => setPaymentMethod('CC')}
                  className={`border rounded p-4 cursor-pointer select-none text-xs flex items-start space-x-3 ${paymentMethod === 'CC' ? 'border-brand-600 bg-brand-50/20 font-bold' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <input
                    type="radio"
                    name="pay-method"
                    checked={paymentMethod === 'CC'}
                    onChange={() => setPaymentMethod('CC')}
                    className="text-brand-600 focus:ring-brand-500 w-4 h-4 mt-0.5"
                  />
                  <div>
                    <span className="text-slate-800 font-bold block">Credit Card Billing</span>
                    <span className="text-[10px] text-slate-400 font-normal mt-0.5 block">Charge standard corporate credit card immediately.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Sub fields for Payment details */}
            {paymentMethod === 'PO' ? (
              <div className="bg-slate-50 border border-slate-250 p-4 rounded grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Corporate PO Number *</label>
                  <input
                    type="text"
                    required
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Upload PO PDF Document</label>
                  <input
                    type="file"
                    disabled
                    className="w-full text-xs text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-250 file:text-slate-700 hover:file:bg-slate-300 cursor-not-allowed"
                  />
                  <span className="text-[10px] text-slate-400 block mt-1">Simulated document handler.</span>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-250 p-4 rounded grid grid-cols-3 gap-4 text-xs">
                <div className="col-span-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Card Number *</label>
                  <input
                    type="text"
                    required
                    value={ccNum}
                    onChange={(e) => setCcNum(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Expiry Date *</label>
                  <input
                    type="text"
                    required
                    value={ccExpiry}
                    onChange={(e) => setCcExpiry(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">CVV / CV2 *</label>
                  <input
                    type="text"
                    required
                    value={ccCvv}
                    onChange={(e) => setCcCvv(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-6">
              <button
                type="button"
                onClick={() => onNavigate('cart')}
                className="text-xs font-bold text-slate-500 flex items-center space-x-1 hover:text-slate-700"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Cart</span>
              </button>

              <button
                type="submit"
                className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-2.5 rounded transition-all border border-brand-600 shadow"
              >
                Place Institutional Order
              </button>
            </div>

          </form>
        </main>

        {/* RIGHT COLUMN: ITEMS BREAKDOWN SUMMARY (Col-span 4) */}
        <aside className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm text-xs">
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Order Breakdown</h3>
            
            {/* Simple list of items */}
            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto custom-scrollbar border-b border-slate-100 pb-4">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <div className="max-w-[70%]">
                    <span className="font-semibold text-slate-800 line-clamp-1">{item.product.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{item.quantity} x {item.option.size}</span>
                  </div>
                  <span className="font-mono text-slate-750 font-bold">${(item.option.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 border-b border-slate-150 pb-4 mb-4 text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono text-slate-800 font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST / Tax (8%):</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Charges:</span>
                {shipping === 0 ? (
                  <span className="text-emerald-600 font-bold uppercase">FREE</span>
                ) : (
                  <span className="font-mono">${shipping.toFixed(2)}</span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center text-sm mb-4">
              <span className="font-bold text-slate-850">Invoice Total:</span>
              <span className="font-mono font-extrabold text-slate-900 text-base">${total.toFixed(2)}</span>
            </div>

            {/* Trust factor */}
            <div className="bg-slate-50 rounded border border-slate-200 p-3.5 flex items-start space-x-2 text-[10px] text-slate-400 leading-relaxed">
              <ShieldCheck className="w-5.5 h-5.5 text-brand-600 mt-0.5 flex-shrink-0" />
              <span>
                Verified secure order processing. Lot validation specifications are audited prior to courier release.
              </span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};
