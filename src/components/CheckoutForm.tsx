"use client";

import React, { useState, useEffect } from "react";

interface CheckoutFormProps {
  products: any[];
  activeProductId?: string;
}

export default function CheckoutForm({ products, activeProductId }: CheckoutFormProps) {
  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
  const [deliveryZone, setDeliveryZone] = useState<"rajshahi" | "outside">("outside");
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: { qty: 1 | 2 } }>({});

  useEffect(() => {
    if (activeProductId) {
      setSelectedItems({
        [activeProductId]: { qty: 1 }
      });
    }
  }, [activeProductId]);

  useEffect(() => {
    if (isSuccess) {
      setTimeout(() => {
        document.getElementById('checkout-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [isSuccess]);

  const toggleProduct = (id: string) => {
    setSelectedItems(prev => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = { qty: 1 };
      }
      return next;
    });
  };

  const updateQty = (id: string, qty: 1 | 2) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: { qty }
    }));
  };

  const subtotal = Object.entries(selectedItems).reduce((acc, [id, data]) => {
    const product = products.find(p => p.id === id);
    if (!product) return acc;
    const base = parseFloat(product.priceRaw) || 0;
    const total = data.qty === 1 ? base : (base * 2) - 100;
    return acc + total;
  }, 0);

  const deliveryCharge = deliveryZone === "rajshahi" ? 80 : 150;
  const grandTotal = subtotal + deliveryCharge;

  const [isLoading, setIsLoading] = useState(false);

  const sanitize = (str: string) => {
    return str.replace(/[<>]/g, '').trim().substring(0, 500);
  };

  const handleSubmit = async () => {
    const itemEntries = Object.entries(selectedItems);
    if (itemEntries.length === 0) {
      alert("অনুগ্রহ করে অন্তত একটি প্রোডাক্ট সিলেক্ট করুন।");
      return;
    }
    
    const cleanName = sanitize(formData.name);
    const cleanPhone = sanitize(formData.phone);
    const cleanAddress = sanitize(formData.address);

    if (!cleanName || !cleanPhone || !cleanAddress) {
      alert("অনুগ্রহ করে সঠিক তথ্য পূরণ করুন।");
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create order in WooCommerce via our Next.js API
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          address: cleanAddress,
          selectedItems,
          deliveryZone
        })
      });

      const data = await response.json();
      if (!data.success && data.message !== 'WooCommerce not configured. Returning success for dev.') {
        console.error("WooCommerce API Error:", data.error);
        alert("অর্ডার সম্পন্ন করতে সমস্যা হচ্ছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
        return;
      }

      setIsSuccess(true);
      
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("অর্ডার সম্পূর্ণ করতে সমস্যা হচ্ছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div id="checkout-success" className="w-full max-w-xl mx-auto bg-white rounded-[2rem] border border-gray-100 shadow-2xl p-10 text-center py-24 mb-10">
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-green-100">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-black mb-4">অর্ডার সম্পন্ন হয়েছে!</h2>
        <p className="text-gray-500 font-medium mb-10 text-sm md:text-base leading-relaxed">
          আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।<br/>খুব শিঘ্রই কল করে স্টক কনফার্ম করা হবে। 
        </p>
        <button onClick={() => window.location.reload()} className="bg-black text-[#ffb800] px-8 py-3.5 rounded-xl text-sm font-black shadow-xl hover:scale-105 active:scale-95 transition-all">
          নতুন অর্ডার করুন
        </button>
      </div>
    );
  }

  return (
    <div id="checkout" className="w-full max-w-xl mx-auto bg-white rounded-[2rem] border border-gray-100 shadow-2xl overflow-hidden mb-10">
      <div className="bg-black py-6 px-4 text-center">
        <h2 className="text-xl md:text-2xl font-black text-[#ffb800] mb-1">অর্ডার সম্পন্ন করুন</h2>
        <p className="text-[10px] md:text-sm text-gray-400 font-medium tracking-widest uppercase">ফর্মটি পূরণ করে অর্ডার কনফার্ম করুন</p>
      </div>

      <div className="p-5 md:p-8">
        {/* Step 1: Product Selection */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#ffb800] text-black w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">১</span>
            <h3 className="text-sm md:text-base font-black text-black tracking-tight">পণ্য নির্বাচন করুন</h3>
          </div>
          
          <div className="space-y-4">
            {products.map((p) => {
              const isSelected = !!selectedItems[p.id];
              return (
                <div key={p.id} className={`flex flex-col border-2 rounded-2xl transition-all duration-300 ${isSelected ? 'border-[#ffb800] bg-[#ffb800]/5 ring-1 ring-[#ffb800]/20' : 'border-gray-50 bg-white hover:border-gray-100'}`}>
                  <label className="flex items-center gap-3 p-4 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => toggleProduct(p.id)}
                      autoComplete="off"
                      className="w-5 h-5 accent-black rounded-lg cursor-pointer flex-shrink-0"
                    />
                    {p.image && <img src={p.image} alt="" className="w-14 h-14 rounded-xl object-cover border border-white shadow-md flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-xs md:text-sm text-black leading-tight mb-0.5">{p.name}</div>
                      <div className="text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-wider">{p.size}</div>
                      <div className="font-black text-sm text-[#ffb800] mt-1">৳{p.priceRaw}</div>
                    </div>
                  </label>

                  {isSelected && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#ffb800]/10 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">পরিমাণ</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                         <button 
                          onClick={() => updateQty(p.id, 1)}
                          className={`flex flex-col items-center justify-center py-2 rounded-xl text-[10px] font-black border-2 transition-all ${selectedItems[p.id].qty === 1 ? 'border-black bg-black text-white shadow-lg' : 'border-gray-100 bg-white text-gray-400 opacity-60'}`}
                         >
                           ১ পিস
                           <span className="text-[8px] font-bold mt-0.5">৳{p.priceRaw}</span>
                         </button>
                         <button 
                          onClick={() => updateQty(p.id, 2)}
                          className={`relative flex flex-col items-center justify-center py-2 rounded-xl text-[10px] font-black border-2 transition-all ${selectedItems[p.id].qty === 2 ? 'border-black bg-black text-white shadow-lg' : 'border-gray-100 bg-white text-gray-400 opacity-60'}`}
                         >
                           ২ পিস
                           <span className="text-[8px] font-bold mt-0.5">৳{(parseFloat(p.priceRaw)*2-100)}</span>
                           <span className="absolute -top-2.5 -right-1 bg-red-600 text-white text-[8px] px-2 py-0.5 rounded-full font-black animate-bounce shadow-md">১০০ টাকা ছাড়!</span>
                         </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Customer Data */}
        <div className="mb-10">
           <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#ffb800] text-black w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">২</span>
            <h3 className="text-sm md:text-base font-black text-black tracking-tight">আপনার তথ্য দিন</h3>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                placeholder="আপনার নাম *" 
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-black focus:bg-white outline-none transition-all text-sm font-bold block"
              />
            </div>
            <div className="relative">
              <input 
                type="tel" 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
                placeholder="মোবাইল নাম্বার *" 
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-black focus:bg-white outline-none transition-all text-sm font-bold block"
              />
            </div>
            <div className="relative">
              <textarea 
                rows={2} 
                value={formData.address} 
                onChange={e => setFormData({...formData, address: e.target.value})} 
                placeholder="সম্পূর্ণ ঠিকানা (জেলা, থানা, গ্রাম/মহল্লা) *" 
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-black focus:bg-white outline-none transition-all text-sm font-bold resize-none block"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Delivery */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#ffb800] text-black w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">৩</span>
            <h3 className="text-sm md:text-base font-black text-black tracking-tight">ডেলিভারি এলাকা</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className={`cursor-pointer p-4 rounded-2xl border-2 text-center transition-all duration-300 relative overflow-hidden ${deliveryZone==='rajshahi' ? 'border-[#ffb800] bg-[#ffb800]/5 ring-1 ring-[#ffb800]/30' : 'border-gray-50 bg-gray-50'}`}>
              <input type="radio" checked={deliveryZone==='rajshahi'} onChange={()=>setDeliveryZone('rajshahi')} className="sr-only" autoComplete="off" />
              <div className="font-extrabold text-[10px] md:text-xs mb-1">রাজশাহী সিটি</div>
              <div className="font-black text-black text-xl">৳৮০</div>
              {deliveryZone==='rajshahi' && <span className="absolute top-1 right-1 text-[#ffb800]">●</span>}
            </label>
            <label className={`cursor-pointer p-4 rounded-2xl border-2 text-center transition-all duration-300 relative overflow-hidden ${deliveryZone==='outside' ? 'border-[#ffb800] bg-[#ffb800]/5 ring-1 ring-[#ffb800]/30' : 'border-gray-50 bg-gray-50'}`}>
              <input type="radio" checked={deliveryZone==='outside'} onChange={()=>setDeliveryZone('outside')} className="sr-only" autoComplete="off" />
              <div className="font-extrabold text-[10px] md:text-xs mb-1">সারাদেশ</div>
              <div className="font-black text-black text-xl">৳১৫০</div>
              {deliveryZone==='outside' && <span className="absolute top-1 right-1 text-[#ffb800]">●</span>}
            </label>
          </div>
        </div>

        {/* Order Summary Summary */}
        <div className="bg-black text-white rounded-3xl p-6 md:p-8 shadow-2xl">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              <span>সাবটোটাল</span>
              <span className="text-white">৳{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              <span>ডেলিভারি</span>
              <span className="text-white">৳{deliveryCharge}</span>
            </div>
            <div className="h-px bg-white/10 w-full mt-4"></div>
          </div>
          
          <div className="flex justify-between items-center mb-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-[#ffb800] uppercase tracking-[0.2em] mb-1">সর্বমোট</span>
              <span className="text-3xl md:text-4xl font-black tracking-tighter">৳{grandTotal.toLocaleString('en-IN')}</span>
              <span className="text-[10px] font-extrabold text-green-500 mt-1 uppercase tracking-wider">● পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</span>
            </div>
            <div className="text-right">
              <span className="text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-widest block">পেমেন্ট মেথড</span>
              <span className="text-xs font-black text-green-500 whitespace-nowrap">ক্যাশ অন ডেলিভারি</span>
            </div>
          </div>
          
          <button 
            onClick={handleSubmit}
            disabled={isLoading}
            className={`w-full text-black font-black py-4 md:py-5 rounded-2xl text-base md:text-xl shadow-[0_10px_30px_-5px_rgba(255,184,0,0.4)] transition-all transform flex items-center justify-center gap-3 ${isLoading ? 'bg-gray-400 cursor-not-allowed scale-100' : 'bg-[#ffb800] hover:shadow-[0_15px_40px_-5px_rgba(255,184,0,0.6)] hover:scale-[1.02] active:scale-95'}`}
          >
            {isLoading ? 'অপেক্ষা করুন...' : 'অর্ডার নিশ্চিত করুন'}
            {!isLoading && <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>}
          </button>
        </div>
        
        <div className="text-center mt-6 flex items-center justify-center gap-2">
           <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
           <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">নিরাপদ ও নিশ্চিত ইন-শা-আল্লাহ</span>
        </div>
      </div>
    </div>
  );
}
