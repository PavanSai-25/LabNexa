import React, { useState } from 'react';
import { Layers, Truck, Clipboard, FileText, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../state/StoreContext';

interface RFQProps {
  onNavigate: (page: string, params?: any) => void;
}

export const RFQ: React.FC<RFQProps> = ({ onNavigate }) => {
  const { cart, submitRFQ, user } = useStore();
  const [step, setStep] = useState(1);

  // Form states
  const [companyName, setCompanyName] = useState(user?.company || '');
  const [taxId, setTaxId] = useState(user?.taxId || '');
  const [shippingAddress, setShippingAddress] = useState(user?.shippingAddress || '');
  const [deliveryDate, setDeliveryDate] = useState('2026-09-15');
  const [notes, setNotes] = useState('');
  
  const [generatedRfqId, setGeneratedRfqId] = useState('');

  const cartSubtotal = cart.reduce((sum, item) => sum + item.option.price * item.quantity, 0);

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !taxId.trim() || !shippingAddress.trim()) {
      alert('Please fill in all required company details.');
      return;
    }
    const rfqId = submitRFQ(companyName, taxId, shippingAddress, deliveryDate, notes);
    setGeneratedRfqId(rfqId);
    setStep(3); // success step
  };

  return (
    <div className="w-full flex-col min-h-screen text-slate-800 text-left bg-slate-50">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-2.5 px-4 md:px-8 border-b border-slate-200 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('cart')} className="hover:underline">Cart</button>
          <span>/</span>
          <span className="font-semibold text-slate-700">Request Quote</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Step Indicator */}
        <div className="flex justify-between items-center mb-8 max-w-lg mx-auto">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
            <span className="text-[10px] uppercase font-bold text-slate-500 mt-1">Details</span>
          </div>
          <div className={`flex-grow h-0.5 mx-2 ${step >= 2 ? 'bg-brand-600' : 'bg-slate-200'}`}></div>
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
            <span className="text-[10px] uppercase font-bold text-slate-500 mt-1">Review</span>
          </div>
          <div className={`flex-grow h-0.5 mx-2 ${step >= 3 ? 'bg-brand-600' : 'bg-slate-200'}`}></div>
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
            <span className="text-[10px] uppercase font-bold text-slate-500 mt-1">Submit</span>
          </div>
        </div>

        {/* STEP 1: FILL DETAILS */}
        {step === 1 && (
          <div className="bg-white border border-slate-200 rounded p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-3 mb-6">
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Request For Quote (RFQ)</h2>
              <p className="text-xs text-slate-500 mt-1">Provide delivery location and institutional details. Our commercial desk will review and assign custom rates.</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company / Institution Name *</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">GSTIN / Tax ID Number *</label>
                  <input
                    type="text"
                    required
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Shipping & Receiving Address *</label>
                <textarea
                  required
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Requested Delivery Date</label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Custom Notes / Special Instructions</label>
                <textarea
                  rows={3}
                  placeholder="Specify batch-lot limits, compliance certifications required (e.g. USP Class VI, ISO certificates), or packaging configurations..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="text-xs font-bold text-slate-500 flex items-center space-x-1 hover:text-slate-700"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Cart</span>
                </button>

                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-2 rounded transition-colors"
                >
                  <span>Review Details</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: REVIEW */}
        {step === 2 && (
          <div className="bg-white border border-slate-200 rounded p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-3 mb-6">
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Review RFQ Submission</h2>
              <p className="text-xs text-slate-500 mt-1">Review the materials and shipping info before generating the official quote tracking ID.</p>
            </div>

            <div className="space-y-6">
              {/* Items Table */}
              <div>
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">Quoting Products</h4>
                <div className="border border-slate-200 rounded overflow-hidden">
                  <table className="w-full text-xs text-slate-700 border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-bold">
                        <th className="p-3 text-left w-1/2">Product Description</th>
                        <th className="p-3 text-center">Quantity</th>
                        <th className="p-3 text-right">Standard Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item, idx) => (
                        <tr key={idx} className="border-b border-slate-100 last:border-0">
                          <td className="p-3 font-semibold text-slate-800">
                            {item.product.name}
                            <span className="text-[10px] text-slate-400 block mt-0.5">Cat: {item.option.sku} ({item.option.size})</span>
                          </td>
                          <td className="p-3 text-center font-bold">{item.quantity}</td>
                          <td className="p-3 text-right font-mono font-bold">${item.option.price.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded border border-slate-150 text-xs">
                <div>
                  <h4 className="font-extrabold text-slate-500 uppercase tracking-wider text-[10px] mb-2">Company Coordinates</h4>
                  <p className="font-semibold text-slate-800">{companyName}</p>
                  <p className="text-slate-500 mt-1">Tax ID: {taxId}</p>
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-500 uppercase tracking-wider text-[10px] mb-2">Delivery Location</h4>
                  <p className="font-semibold text-slate-800">{shippingAddress}</p>
                  <p className="text-slate-500 mt-1">Est. Delivery: {deliveryDate}</p>
                </div>
              </div>

              {notes && (
                <div className="bg-slate-50 p-4 rounded border border-slate-150 text-xs">
                  <h4 className="font-extrabold text-slate-500 uppercase tracking-wider text-[10px] mb-2">Custom specifications</h4>
                  <p className="text-slate-700 whitespace-pre-wrap">{notes}</p>
                </div>
              )}

              <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-slate-500 flex items-center space-x-1 hover:text-slate-700"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Edit Details</span>
                </button>

                <button
                  onClick={handleSubmitQuote}
                  className="bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-2.5 rounded transition-all border border-brand-600 shadow"
                >
                  Submit Quote Request
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 3 && (
          <div className="bg-white border border-slate-200 rounded p-8 text-center flex flex-col items-center shadow-sm">
            <CheckCircle2 className="w-16 h-16 text-emerald-600 mb-4" />
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">RFQ Submitted Successfully</h2>
            <p className="text-xs text-slate-500 mt-2 max-w-md">
              Your quote request has been entered as **{generatedRfqId}**. The LabNexa commercial desk has been notified.
            </p>

            <div className="mt-6 border border-slate-200 bg-slate-50 p-4 rounded text-xs text-left w-full max-w-md">
              <div className="flex justify-between py-1">
                <span className="text-slate-400">RFQ ID:</span>
                <span className="font-bold font-mono">{generatedRfqId}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-brand-600 bg-brand-50 px-1.5 py-0.2 rounded">Pending Review</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Items:</span>
                <span className="font-bold">{cart.length} catalog items</span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => onNavigate('dashboard', { activeTab: 'Quotes' })}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-5 py-2.5 rounded transition-all"
              >
                Track on User Dashboard
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-5 py-2.5 rounded transition-all"
              >
                Return to Home
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
