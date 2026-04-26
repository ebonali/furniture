"use client";

import React, { useState } from "react";
import ProductImage from "./ProductImage";

export default function OrderButton({ productName, productPrice, productImage = "" }: { productName: string, productPrice: string, productImage?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
  
  // Package Selection
  const [selectedPackage, setSelectedPackage] = useState<1 | 2>(1);

  // Parse price
  const cleanPriceRaw = productPrice.replace(/[^0-9.]/g, '');
  const basePrice = parseFloat(cleanPriceRaw) || 0;
  
  // Package Logic
  const discountAmount = 200; // Fixed discount for 2 pieces
  const price1 = basePrice;
  const price2 = (basePrice * 2) - discountAmount;
  
  const currentTotal = selectedPackage === 1 ? price1 : price2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("অনুগ্রহ করে আপনার নাম, মোবাইল নাম্বার এবং সম্পূর্ণ ঠিকানা সঠিকভাবে লিখুন।");
      return;
    }

    const text = `অর্ডার কনফার্মেশন:\nপ্রোডাক্ট: ${productName}\nপ্যাকেজ: ${selectedPackage} পিস\nমোট মূল্য: ৳${currentTotal}\n\nডেলিভারি অ্যাড্রেস:\nনাম: ${formData.name}\nমোবাইল: ${formData.phone}\nঠিকানা: ${formData.address}\n\nডেলিভারি মেথড: ক্যাশ অন ডেলিভারি (ফ্রি)`;
    const url = `https://wa.me/8801351625721?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsOpen(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full bg-black hover:bg-primary hover:text-black text-white font-extrabold py-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg active:scale-95"
      >
        <span>অর্ডার করুন</span>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </button>

      {/* Checkout Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-0 md:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          {/* Main Checkout Container matching the screenshot design */}
          <div className="bg-[#f0f8ec] w-full max-w-4xl min-h-screen md:min-h-0 relative animate-in fade-in zoom-in-95 duration-300 md:my-10 border border-green-800/10 shadow-2xl">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full text-gray-800 shadow-sm transition"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="p-4 md:p-8">
              
              {/* Select Package Section */}
              <div className="mb-8">
                <h3 className="text-lg font-extrabold text-black mb-4">সিলেক্ট করুন</h3>
                
                <div className="flex flex-col gap-3">
                  {/* Package 1 */}
                  <label className={`cursor-pointer flex items-center justify-between p-3 bg-white border ${selectedPackage === 1 ? 'border-[#e64a19]' : 'border-gray-200'} transition-colors`}>
                    <div className="flex items-center gap-4">
                      <input 
                        type="radio" 
                        name="package" 
                        checked={selectedPackage === 1}
                        onChange={() => setSelectedPackage(1)}
                        className="w-4 h-4 text-green-600 focus:ring-green-600 border-gray-300"
                      />
                      <div className="flex items-center gap-3">
                        {productImage ? (
                          <div className="w-12 h-12 border border-gray-100 flex-shrink-0">
                            <img src={productImage} alt={productName} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 border border-gray-200 flex-shrink-0" />
                        )}
                        <div>
                          <div className="font-extrabold text-sm md:text-base">{productName} - ১ পিস</div>
                          <div className="text-xs text-gray-500 font-medium">অসাধারণ কোয়ালিটি এবং সুন্দর ডিজাইন!</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-[#e64a19] text-white text-[10px] md:text-xs font-bold px-2 py-0.5 mb-1 inline-block">ফ্রি ডেলিভারি</div>
                      <div className="font-extrabold text-sm md:text-base">৳ {price1.toLocaleString('en-IN')}</div>
                    </div>
                  </label>

                  {/* Package 2 */}
                  <label className={`cursor-pointer flex items-center justify-between p-3 bg-white border ${selectedPackage === 2 ? 'border-[#e64a19]' : 'border-gray-200'} transition-colors`}>
                    <div className="flex items-center gap-4">
                      <input 
                        type="radio" 
                        name="package" 
                        checked={selectedPackage === 2}
                        onChange={() => setSelectedPackage(2)}
                        className="w-4 h-4 text-green-600 focus:ring-green-600 border-gray-300"
                      />
                      <div className="flex items-center gap-3">
                        {productImage ? (
                          <div className="w-12 h-12 border border-gray-100 flex-shrink-0">
                            <img src={productImage} alt={productName} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 border border-gray-200 flex-shrink-0" />
                        )}
                        <div>
                          <div className="font-extrabold text-sm md:text-base">{productName} - ২ পিস</div>
                          <div className="text-xs text-gray-500 font-medium">ফ্রি ডেলিভারি + স্পেশাল ডিসকাউন্ট!</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-[#e64a19] text-white text-[10px] md:text-xs font-bold px-2 py-0.5 mb-1 inline-block">৳{discountAmount} টাকা ছাড়</div>
                      <div className="font-extrabold text-sm md:text-base">৳ {price2.toLocaleString('en-IN')}</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                
                {/* Left Column: Form */}
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold text-black mb-5">অর্ডারের তথ্য</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-extrabold text-black mb-1">আপনার নাম <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-green-700/50 rounded-md focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none transition bg-white text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-extrabold text-black mb-1">মোবাইল নাম্বার <span className="text-red-500">*</span></label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-3 py-2 border border-green-700/50 rounded-md focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none transition bg-white text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-extrabold text-black mb-1">সম্পূর্ণ ঠিকানা <span className="text-red-500">*</span></label>
                      <input 
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full px-3 py-2 border border-green-700/50 rounded-md focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none transition bg-white text-sm"
                      />
                    </div>

                    <div className="pt-4">
                      <h3 className="text-lg font-extrabold text-black mb-3">Shipping</h3>
                      <input 
                        type="text" 
                        disabled 
                        value="ফ্রি হোম ডেলিভারি!" 
                        className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white/50 text-gray-500 text-sm italic"
                      />
                    </div>
                  </form>
                </div>

                {/* Right Column: Order Summary */}
                <div className="flex-1 md:pl-4 mb-20 md:mb-0">
                  <h3 className="text-lg font-extrabold text-black mb-5">Your order</h3>
                  
                  <div className="bg-transparent text-sm">
                    {/* Header */}
                    <div className="flex justify-between font-bold text-gray-800 mb-3 pb-2 border-b border-gray-300">
                      <span>Product</span>
                      <span>Subtotal</span>
                    </div>
                    
                    {/* Product Row */}
                    <div className="flex justify-between items-center py-3 border-b border-gray-200 border-dashed">
                      <div className="flex items-center gap-3">
                        {productImage && (
                          <div className="w-10 h-10 border border-gray-200 flex-shrink-0">
                            <img src={productImage} alt={productName} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <span className="font-extrabold text-sm">{productName} - {selectedPackage} পিস</span>
                        <span className="text-gray-500 text-xs">× 1</span>
                      </div>
                      <div className="font-extrabold">৳ {currentTotal.toLocaleString('en-IN')}</div>
                    </div>

                    {/* Subtotal Row */}
                    <div className="flex justify-between items-center py-3 border-b border-gray-200 border-dashed text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-black">৳ {currentTotal.toLocaleString('en-IN')}</span>
                    </div>

                    {/* Total Row */}
                    <div className="flex justify-between items-center py-3 font-extrabold text-black">
                      <span>Total</span>
                      <span>৳ {currentTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* COD Notice Box */}
                  <div className="bg-[#f8fcf5] border border-gray-100 rounded-md p-4 mt-6 mb-6">
                    <div className="font-extrabold text-gray-800 mb-2">ক্যাশ অন ডেলিভারি</div>
                    <div className="bg-white p-3 border border-gray-100 text-sm font-bold text-gray-800 shadow-sm">
                      ডেলিভারি চার্জ ফ্রি
                    </div>
                  </div>
                  
                  {/* Fixed Bottom Button on Mobile, Standard on Desktop */}
                  <div className="fixed md:static bottom-0 left-0 w-full p-4 md:p-0 bg-white md:bg-transparent border-t md:border-0 border-gray-200 z-50">
                    <button 
                      onClick={handleSubmit}
                      className="w-full bg-[#18a614] hover:bg-[#128a0e] text-white font-extrabold py-3.5 rounded transition-colors text-lg active:scale-95 shadow-md flex items-center justify-center gap-2"
                    >
                      অর্ডার কনফার্ম করুন ৳ {currentTotal.toLocaleString('en-IN')}
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
