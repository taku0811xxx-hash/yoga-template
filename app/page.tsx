'use client';

import React, { useState } from 'react';
import Image from "next/image";

export default function YogaPage() {
  const lineUrl = "https://line.me/R/ti/p/@your_id";
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const yogaPlans = [
    { title: "Light", price: "12,000", desc: "月4回 / 初心者の方に" },
    { title: "Standard", price: "22,000", desc: "月8回 / 習慣化したい方に", recommend: true },
    { title: "Premium", price: "35,000", desc: "通い放題 / 深めたい方に" },
  ];

  const faqs = [
    { q: "体が非常に硬いのですが大丈夫ですか？", a: "全く問題ありません。ヨガは体を柔らかくするためのものではなく、今の自分の呼吸を感じ、心身を整えるためのものです。インストラクターが無理のない範囲で丁寧にサポートします。" },
    { q: "どのような服装が良いですか？", a: "動きやすいレギンスやTシャツなど、締め付けの少ない服装であれば何でも構いません。更衣室も完備しております。" },
    { q: "男性でも参加できますか？", a: "はい、もちろんです。当スタジオは性別を問わず、心地よく自分と向き合える空間作りを心がけております。" },
  ];

  return (
    <main className="bg-[#FAF9F6] text-[#333333] selection:bg-[#B2AC88] font-sans selection:text-white">
      
      {/* ===== Header ===== */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-white/30 backdrop-blur-md border-b border-[#B2AC88]/10">
        <div className="flex flex-col">
          <h1 className="text-xl font-light tracking-[0.2em] uppercase leading-none text-[#555]">
            SAMPLE <span className="font-bold text-[#B2AC88]">YOGA</span>
          </h1>
          <span className="text-[8px] tracking-[0.2em] text-[#999] uppercase mt-1">Mindfulness & Movement</span>
        </div>
        <div className="flex items-center gap-8">
          <nav className="hidden lg:flex gap-10 text-[10px] font-medium tracking-[0.2em] uppercase text-[#777]">
            <a href="#about" className="hover:text-[#B2AC88] transition">About</a>
            <a href="#instructor" className="hover:text-[#B2AC88] transition">Instructor</a>
            <a href="#pricing" className="hover:text-[#B2AC88] transition">Pricing</a>
            <a href="#access" className="hover:text-[#B2AC88] transition">Access</a>
          </nav>
          <a href={lineUrl} target="_blank" className="bg-[#B2AC88] hover:bg-[#A39D79] text-white transition-all duration-500 px-8 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
            LINE予約
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#F0EEE9]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-white/20 z-10" />
          <Image src="/hero-yoga.jpg" alt="Yoga Practice" fill priority className="object-cover opacity-80" />
        </div>
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <span className="text-[#B2AC88] font-bold tracking-[0.8em] text-[10px] mb-8 block uppercase">Inner Peace & Balance</span>
          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-10 tracking-tight text-[#444]">
            呼吸を整え、<br /><span className="font-serif italic text-[#B2AC88]">本来の自分</span>へ。
          </h2>
          <p className="text-[#777] max-w-md mx-auto mb-12 text-xs md:text-sm leading-[2.5] tracking-widest font-light">
            喧騒を離れ、静寂の中で自分と向き合う時間。<br />
            しなやかな体と、穏やかな心を取り戻す。<br />
            上質な空間で、心身を解き放ちませんか。
          </p>
          <a href={lineUrl} target="_blank" className="inline-block border border-[#B2AC88] text-[#B2AC88] px-14 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#B2AC88] hover:text-white transition-all duration-700">
            体験予約はこちら
          </a>
        </div>
      </section>

      {/* ===== About: コンセプトを深く伝える ===== */}
      <section id="about" className="py-40 px-6 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#B2AC88] font-bold tracking-[0.4em] text-[10px] mb-6 block uppercase">Our Philosophy</span>
          <h3 className="text-3xl md:text-4xl font-light mb-12 tracking-widest text-[#444]">
            「何もしない」という、<br />贅沢な時間。
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-16 text-left">
            <div className="relative w-full md:w-1/2 aspect-video rounded-3xl overflow-hidden shadow-xl">
              <Image src="/yoga-about.jpg" alt="Yoga Atmosphere" fill className="object-cover" />
            </div>
            <div className="w-full md:w-1/2">
              <p className="text-[#777] text-xs md:text-sm leading-[2.2] font-light">
                日々、多くの情報や役割に囲まれている私たち。<br />
                ヨガのマットの上だけは、誰のためでもない「自分自身」に戻るための場所です。<br /><br />
                特別な知識も、柔らかい体も必要ありません。ただそこに座り、呼吸を深める。それだけで、明日の自分を少しだけ好きになれるはずです。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Instructor ===== */}
      <section id="instructor" className="py-40 px-6 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="relative w-full md:w-1/2 aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl shadow-[#B2AC88]/10">
            <Image src="/trainer-yoga.jpg" alt="Yoga Instructor" fill className="object-cover" />
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-[#B2AC88] font-bold tracking-[0.4em] text-[10px] mb-4 block uppercase">Lead Instructor</span>
            <h3 className="text-4xl md:text-5xl font-light mb-8 tracking-tighter text-[#444]">
              Haruka <span className="font-serif italic text-[#B2AC88]">Suzuki</span>
            </h3>
            <p className="text-[#666] text-sm leading-[2.2] mb-10 font-light text-left">
              インドでの修行を経て、ヨガの本質を追求。<br />
              ポーズの完成度だけでなく、瞑想や呼吸法を通じて「心の静寂」を届けることを大切にしています。
            </p>
            <div className="space-y-4 border-t border-[#F0EEE9] pt-10">
              <p className="text-[10px] tracking-widest text-[#999] uppercase font-bold text-left">Background</p>
              <ul className="text-xs text-[#777] space-y-2 tracking-widest leading-loose text-left">
                <li>・RYT500 認定インストラクター</li>
                <li>・マインドフルネス瞑想 指導者養成講座修了</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pricing ===== */}
      <section id="pricing" className="py-40 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <h3 className="text-3xl font-light tracking-widest text-[#444] uppercase mb-4">Pricing Plans</h3>
            <div className="w-12 h-[1px] bg-[#B2AC88] mx-auto opacity-50" />
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {yogaPlans.map((plan, i) => (
              <div key={i} className={`p-12 rounded-[3rem] text-center transition-all duration-500 ${plan.recommend ? 'bg-white shadow-xl shadow-[#B2AC88]/10 scale-105 border border-[#B2AC88]/10' : 'border border-[#E0DED7]'}`}>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 text-[#B2AC88]">{plan.title}</h4>
                <div className="mb-8">
                  <span className="text-xs text-[#999] align-top mr-1">¥</span>
                  <span className="text-5xl font-light tracking-tighter text-[#444]">{plan.price}</span>
                </div>
                <p className="text-[10px] mb-12 text-[#999] tracking-widest leading-relaxed">{plan.desc}</p>
                <a href={lineUrl} target="_blank" className={`block w-full py-4 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${plan.recommend ? 'bg-[#B2AC88] text-white hover:bg-[#444]' : 'border border-[#B2AC88] text-[#B2AC88] hover:bg-[#B2AC88] hover:text-white'}`}>
                  Join Us
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-40 bg-[#F9F8F5] px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-light tracking-[0.4em] uppercase text-[#B2AC88]">FAQ</h3>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-[#E0DED7] pb-6">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left hover:text-[#B2AC88] transition-colors">
                  <span className="text-sm text-[#444] font-medium italic">Q. {faq.q}</span>
                  <span className="text-[#B2AC88] text-xl font-light">{openFaq === i ? '−' : '+'}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                  <p className="text-[#999] text-xs leading-[2.2] font-light italic">A. {faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Access ===== */}
      <section id="access" className="py-40 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="rounded-[4rem] overflow-hidden aspect-[4/3] relative border border-[#F0EEE9] shadow-xl">
               <Image src="/studio-interior.jpg" alt="Studio Interior" fill className="object-cover" />
            </div>
            <div className="text-left">
              <span className="text-[#B2AC88] font-bold tracking-[0.4em] text-[10px] mb-4 block uppercase">Studio Access</span>
              <h3 className="text-3xl font-light mb-8 text-[#444] uppercase tracking-widest">Access Information</h3>
              <div className="text-sm text-[#777] leading-[2.5] font-light mb-10">
                <p className="text-[#444] font-bold mb-2 text-base">SAMPLE YOGA 仙川スタジオ</p>
                <p>〒182-0002 東京都調布市仙川町 X-X-X</p>
                <p>京王線「仙川駅」より徒歩3分</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-24 border-t border-[#F0EEE9] text-center bg-white">
        <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-[#555] mb-8">SAMPLE <span className="font-bold text-[#B2AC88]">YOGA</span></h2>
        <p className="text-[9px] text-[#999] tracking-[0.4em] uppercase font-light">© 2026 SAMPLE YOGA STUDIO.</p>
      </footer>
    </main>
  );
}