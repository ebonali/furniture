import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-xl max-w-lg w-full border border-gray-100">
        <h1 className="text-9xl font-black text-[#ffb800] mb-4">404</h1>
        <h2 className="text-2xl font-black text-black mb-4">পেজটি পাওয়া যায়নি</h2>
        <p className="text-gray-500 font-medium mb-8">
          আপনি যে পেজটি খুঁজছেন তা মুছে ফেলা হয়েছে অথবা লিংকটি সঠিক নয়। 
        </p>
        <Link 
          href="/" 
          className="inline-block bg-black text-[#ffb800] px-8 py-3.5 rounded-xl text-sm font-black shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}
