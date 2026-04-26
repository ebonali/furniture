"use client";

import React, { useState, useEffect, useRef } from "react";
import ProductImage from "./ProductImage";
import CheckoutForm from "./CheckoutForm";
import FloatingWidget from "./FloatingWidget";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const { ref, v } = useReveal();
  return <div ref={ref} className={`transition-all duration-500 ease-out ${v ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function ImageWithSkeleton({ src, alt, className }: { src: string, alt: string, className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, []);

  return (
    <div className={`relative flex-shrink-0 ${className || ''}`}>
      {!loaded && <div className="absolute inset-0 skeleton" style={{ borderRadius: 'inherit' }} />}
      <img 
        ref={imgRef}
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`} 
        onLoad={() => setLoaded(true)}
        style={{ borderRadius: 'inherit' }}
      />
    </div>
  );
}

export default function LandingPageUI({ products }: { products: any[] }) {
  const logoUrl = "https://i.ibb.co.com/MDm1DJD6/cropped-circle-image1.png";
  const [activeProductId, setActiveProductId] = useState<string>("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleOrderScroll = (id?: string) => {
    if (id) setActiveProductId(id);
    document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans selection:bg-[#ffb800]/30 overflow-x-hidden">

      {/* Top Bar - Compact */}
      <div className="bg-black text-white text-[10px] md:text-xs font-bold py-2 px-3 text-center tracking-wide flex flex-col md:flex-row items-center justify-center gap-1 md:gap-4">
        <span>🚚 পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</span>
        <span className="hidden md:inline">|</span>
        <span>📞 স্টক নিশ্চিত করতে অর্ডারের পর কল করুন: <a href="tel:01792047215" className="text-[#ffb800] underline">01792-047215</a></span>
      </div>

      {/* Navbar - Refined with Logo */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all h-14 md:h-16 flex items-center">
        <div className="max-w-6xl mx-auto px-4 w-full flex items-center justify-between">
          <a href="https://atoallmarketing.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
            <ImageWithSkeleton src={logoUrl} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border border-gray-100" />
            <div className="flex flex-col">
              <span className="text-base md:text-xl font-black tracking-tight text-black uppercase leading-none">A TO ALL</span>
              <span className="text-[#ffb800] text-[8px] md:text-[9px] font-bold tracking-[0.15em] uppercase block">Marketing</span>
            </div>
          </a>

          <button
            onClick={() => handleOrderScroll()}
            className="bg-[#ffb800] text-black px-5 py-2 rounded-xl text-xs md:text-sm font-black shadow-lg shadow-[#ffb800]/20 active:scale-95 transition-all"
          >
            অর্ডার করুন
          </button>
        </div>
      </nav>

      {/* Hero - Enhanced Premium UI */}
      <section className="relative overflow-hidden bg-white">
        {/* Premium Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#fff9e6_0%,#ffffff_100%)]"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] pointer-events-none"></div>
        
        {/* Animated Glow Blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-yellow-200/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-orange-100/30 rounded-full blur-[80px]"></div>

        <div className="px-4 pt-12 pb-16 md:pt-24 md:pb-28 text-center relative max-w-5xl mx-auto z-10">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-yellow-200 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c99200] mb-6 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              প্রিমিয়াম ওয়াল ডেকোর কালেকশন
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-6 leading-[1.05] text-black">
              দেয়ালে ফুটুক<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb800] via-[#e5a500] to-[#ffb800]">আভিজাত্যের ছোঁয়া</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-sm md:text-xl text-gray-500 max-w-xl mx-auto mb-10 font-medium leading-relaxed">
              ওয়াম কালার চেন লাইট, ১২মিলি পারটেক্স বোর্ড ও আর্টিফিশিয়াল ফুলে তৈরি আমাদের স্মার্ট ওয়াল শেলফ আপনার ঘরকে করবে আধুনিক।
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#products" className="group bg-black text-white px-10 py-4.5 rounded-2xl text-base font-black shadow-2xl shadow-black/20 hover:bg-[#ffb800] hover:text-black transition-all transform hover:-translate-y-1 active:scale-95 flex items-center gap-2">
                কালেকশন দেখুন
                <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
              </a>
              <a href="tel:01792047215" className="flex items-center gap-2 text-gray-400 hover:text-black font-bold transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                সরাসরি কল করুন
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ribbon - Premium Re-design */}
      <div className="bg-gradient-to-r from-yellow-300 via-[#ffb800] to-yellow-300 py-3 my-10 overflow-hidden shadow-[0_15px_40px_-5px_rgba(255,184,0,0.6)] transform -rotate-2 scale-105 border-y-4 border-black relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="flex animate-marquee gap-8 md:gap-16 text-black font-black text-xs md:text-sm uppercase tracking-[0.2em] whitespace-nowrap drop-shadow-sm">
          {[...Array(6)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-2 md:gap-3">
                <span className="bg-black text-[#ffb800] rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm">✓</span>
                ওয়াম কালার চেন লাইট
              </span>
              <span className="flex items-center gap-2 md:gap-3">
                <span className="bg-black text-[#ffb800] rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm">✓</span>
                ১২মিলি পারটেক্স বোর্ড
              </span>
              <span className="flex items-center gap-2 md:gap-3">
                <span className="bg-black text-[#ffb800] rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm">✓</span>
                প্রিমিয়াম আর্টিফিশিয়াল ফুল
              </span>
              <span className="flex items-center gap-2 md:gap-3">
                <span className="bg-black text-[#ffb800] rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm">✓</span>
                ইলেকট্রিক সংযোগ
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Grid - More compact */}
      <section id="products" className="max-w-6xl mx-auto py-12 px-4">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-black mb-3">আমাদের কালেকশন</h2>
            <div className="w-16 h-1.5 bg-[#ffb800] mx-auto rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 60}>
              <div className="bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                <div 
                  className="relative aspect-square bg-gray-50 overflow-hidden cursor-zoom-in group/img"
                  onClick={() => setPreviewImage(product.image)}
                >
                  <span className="absolute top-2 left-2 z-10 bg-white/90 text-[7px] md:text-[8px] font-black px-1.5 md:px-2 py-0.5 md:py-1 rounded-full border border-gray-100 uppercase tracking-widest">{product.tag}</span>
                  <span className="absolute top-2 right-2 z-10 bg-black/80 text-white text-[7px] md:text-[8px] font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded-full">{product.size}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/10 transition-colors z-[2] flex items-center justify-center">
                    <svg className="w-8 h-8 text-white opacity-0 group-hover/img:opacity-100 transition-opacity transform scale-50 group-hover/img:scale-100 duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                  <ProductImage src={product.image} fallbackSrc={`https://placehold.co/400x400/f8f8f8/999?text=${encodeURIComponent(product.name.split(' ')[0])}`} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="p-2.5 md:p-4 flex flex-col flex-1">
                  <h3 className="font-black text-[10px] md:text-sm text-black leading-tight mb-1 md:mb-2 line-clamp-2 md:h-10">{product.name}</h3>
                  <div className="flex flex-wrap gap-1 mb-2 md:mb-4 text-[6px] md:text-[8px] font-bold text-gray-400">
                    <span className="bg-gray-50 px-1 py-0.5 rounded border border-gray-100">১২মিলি বোর্ড</span>
                    <span className="bg-gray-50 px-1 py-0.5 rounded border border-gray-100">চেন লাইট</span>
                  </div>

                  <div className="mt-auto flex flex-col gap-1.5">
                    <div>
                        <div className="text-[6px] md:text-[8px] font-black text-gray-300 uppercase tracking-widest mb-0.5">মূল্য</div>
                        <div className="font-black text-sm md:text-xl text-black">৳{product.priceRaw}</div>
                    </div>
                    <button 
                      onClick={() => handleOrderScroll(product.id)}
                      className="bg-black text-white w-full px-2 py-1.5 md:py-2.5 rounded-lg text-[9px] md:text-[11px] font-black shadow-lg hover:bg-[#ffb800] hover:text-black transition-all active:scale-95"
                    >
                      অর্ডার করুন
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="py-12 md:py-20 bg-gray-50 border-y border-gray-100 scale-[0.98]">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 md:gap-8 px-4">
          {[
            { icon: "M5 13l4 4L19 7", title: "কোয়ালিটি গ্যারান্টি", desc: "প্রিমিয়াম মেটেরিয়াল" },
            { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", title: "দ্রুত ডেলিভারি", desc: "সারাদেশে নিরাপদ শিপিং" },
            { icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z", title: "ক্যাশ অন ডেলিভারি", desc: "হাতে পেয়ে পেমেন্ট" },
          ].map((item, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="text-center group">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-100 shadow-sm group-hover:bg-[#ffb800]/10 transition-colors">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-[#ffb800]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} /></svg>
                </div>
                <h4 className="text-[11px] md:text-sm font-black mb-1">{item.title}</h4>
                <p className="text-[9px] md:text-xs text-gray-400 font-bold uppercase tracking-wider">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Checkout Form */}
      <section className="bg-white py-12 md:py-24 px-4 overflow-hidden">
        <Reveal>
          <CheckoutForm products={products} activeProductId={activeProductId} />
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white pt-16 pb-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <a href="https://atoallmarketing.com/" target="_blank" rel="noopener noreferrer" className="text-center md:text-left flex flex-col items-center md:items-start gap-4 hover:opacity-80 transition-opacity">
            <ImageWithSkeleton src={logoUrl} alt="" className="w-16 h-16 rounded-full border-2 border-[#ffb800]/20" />
            <div>
              <div className="font-black text-2xl tracking-tight uppercase leading-none mb-1 text-white">A TO ALL</div>
              <p className="text-[#ffb800] text-xs font-bold tracking-widest uppercase">Marketing LTD</p>
            </div>
          </a>
          <div className="bg-neutral-900/50 p-8 rounded-3xl text-center md:text-right border border-neutral-800">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 block">যোগাযোগ করুন</span>
            <a href="tel:01792047215" className="text-2xl md:text-3xl font-black text-[#ffb800] hover:text-white transition-colors block mb-2">01792-047215</a>
            <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Rajshahi Assam Colony Bowbazar</p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-neutral-900 text-center font-bold text-[10px] text-gray-600 uppercase tracking-widest">
          © {new Date().getFullYear()} A To All Marketing LTD. All rights reserved.
        </div>
      </footer>

      <FloatingWidget />

      {/* Image Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <button 
            className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors"
            onClick={() => setPreviewImage(null)}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={previewImage} 
            alt="Preview" 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
