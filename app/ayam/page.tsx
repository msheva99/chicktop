'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function PromoKuchKuch() {
  const [status, setStatus] = useState<'loading' | 'success' | 'already' | 'soldout'>('loading');
  const [remaining, setRemaining] = useState<number>(20);

  useEffect(() => {
    const checkPromo = async () => {
      try {
        const res = await fetch('/api/promo');
        const data = await res.json();
        
        setRemaining(data.remaining ?? 0);

        if (data.success) {
          setStatus('success');
        } else if (data.already) {
          setStatus('already');
        } else {
          setStatus('soldout');
        }
      } catch (e) {
        setStatus('soldout');
      }
    };
    checkPromo();
  }, []);

  const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center p-4 font-sans text-[#1a1a1a] overflow-hidden">
      <div className="fixed inset-0 -z-10 w-full h-full">
        <Image 
          src="/images/tampilan_diskon.png" 
          alt="Background" 
          fill 
          priority 
          className="object-cover object-center" 
        />
        <div className="absolute inset-0 bg-[#4a0404]/40"></div>
      </div>
      <div className="relative z-10 w-full flex justify-center scale-95">
        {children}
      </div>
    </div>
  );

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-[#8b0000] font-bold text-sm uppercase tracking-widest">
        Menyiapkan Kejutan...
      </div>
    );
  }

  if (status === 'success' || status === 'already') {
    return (
      <BackgroundWrapper>
        <div className="w-full max-w-[320px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(74,4,4,0.4)] text-center p-6 pt-4 animate-in fade-in zoom-in duration-500 border border-red-100">
          
          {/* Logo: Margin dikurangi agar konten di bawahnya naik */}
          <div className="relative w-28 h-12 mx-auto mb-1">
            <Image src="/images/logo.png" alt="Logo" fill className="object-contain" />
          </div>

          <div className="space-y-0">
            <h2 className="text-3xl font-black text-[#8b0000] tracking-tighter uppercase leading-none">
              SELAMAT!
            </h2>
            <p className="text-[14px] font-bold text-gray-700 uppercase">
              Kamu Mendapat AYAM GRATIS
            </p>
          </div>

          {/* Bagian syarat paket: Jarak antar elemen (my-4 ke my-3) dikurangi */}
          <div className="my-3 space-y-1.5">
            <div className="leading-tight">
              <p className="text-[10px] font-bold text-gray-500 uppercase px-4">Beli Paket Chicken Wing atau</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase">Paket Ayam Celup, <span className="text-[8px] lowercase italic">(langsung dapat)</span></p>
            </div>
            
            <h1 className="text-[26px] font-black text-[#d40000] leading-none tracking-tighter uppercase">
              FREE 1 PORSI<br/>FRIED CHICKEN
            </h1>
          </div>

          <div className="mb-3">
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-red-50 bg-white rounded-2xl px-3 py-2 w-full shadow-sm hover:border-red-600 transition-all text-left"
            >
              <span className="text-xl">📍</span>
              <div>
                <p className="text-[10px] font-black text-gray-800 leading-none">Klik tag lokasi</p>
                <p className="text-[9px] text-gray-500 font-medium italic leading-none mt-0.5">untuk datang ke outlet</p>
              </div>
            </a>
          </div>

          <div className="bg-[#ffcc00] rounded-2xl py-3 mb-3 text-[#4a0404] shadow-inner border border-[#e6b800]">
             <div className="flex justify-center items-baseline gap-1">
               <span className="text-4xl font-black tabular-nums tracking-tighter">
                 {String(remaining).padStart(2, '0')}
               </span>
               <span className="text-[10px] font-black uppercase">Orang Lagi</span>
             </div>
             <p className="text-[8px] font-bold uppercase tracking-widest opacity-80">
               Sisa Kuota Promo Hari Ini
             </p>
          </div>

          <div className="bg-gradient-to-r from-[#8b0000] to-[#4a0404] rounded-xl p-3 text-white shadow-lg">
            <p className="font-black text-[11px] leading-tight uppercase">
              Tunjukkan halaman ini ke kasir<br/>dan nikmati ayam gratisnya
            </p>
            <div className="mt-2 flex items-center justify-center gap-1.5 border-t border-white/20 pt-1.5 text-[9px] font-black animate-pulse text-yellow-400">
              📸 SIMPAN ATAU SCREENSHOT SEKARANG
            </div>
          </div>

          <div className="mt-3">
            {status === 'already' && (
               <div className="mt-2 inline-block px-3 py-0.5 bg-red-50 text-[#8b0000] text-[10px] font-black rounded-full border border-red-100">
                 ✓ PROMO TELAH DIKLAIM
               </div>
            )}
          </div>
        </div>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper>
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl max-w-[280px] w-full text-center border-4 border-red-50">
        <h1 className="text-xl font-black text-red-800 uppercase">YAH, PROMO HABIS!</h1>
        <p className="text-gray-500 text-[10px] mt-2 leading-relaxed px-2">
          Maaf, kuota ayam gratis sudah penuh. Tunggu promo Chicktop selanjutnya!
        </p>
      </div>
    </BackgroundWrapper>
  );
}