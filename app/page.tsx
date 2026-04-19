"use client";
import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Link from "next/link";

export default function MelbLandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameCount = 100;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // --- PARALLAX LIFTING ---
  // These control the side columns "lifting" up over the background
  const leftColumnLift = useTransform(scrollYProgress, [0.1, 0.4], [600, -100]);
  const rightColumnLift = useTransform(scrollYProgress, [0.2, 0.5], [800, -200]);

  // Image sequence logic
  const currentIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/asset/Coffee_Can_Explodes_From_Water${i.toString().padStart(3, "0")}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) setImages(loadedImages);
      };
      loadedImages[i - 1] = img;
    }
  }, []);

  useEffect(() => {
    const render = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      const activeImg = images[Math.round(currentIndex.get())];
      if (context && canvas && activeImg) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(activeImg, 0, 0, canvas.width, canvas.height);
      }
    };
    const unsubscribe = currentIndex.on("change", render);
    render();
    return () => unsubscribe();
  }, [images, currentIndex]);

  return (
    <main ref={containerRef} className="relative h-full bg-[#1e1b6d] text-white">
      
      {/* 1. THE FIXED BACKGROUND VIDEO */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden z-0">
        <canvas
          ref={canvasRef}
          width={1080}
          height={1920}
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        {/* Subtle Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
      </div>

      {/* 2. THE SCROLLABLE CONTENT LAYER */}
      <div className="relative z-10 -mt-[100vh]">
        
        {/* HERO SECTION: This will now scroll UP naturally */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <span className="text-[10px] tracking-[0.8em] font-mono mb-4 text-white/50 block">
              EST. 2026 — PORTABLE
            </span>
            <h1 className="text-[20vw] md:text-[14vw] font-light tracking-[-0.05em] leading-none">
              MELB<span className="text-[5vw] align-top ml-2">✈</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif italic tracking-[0.6em] text-white/80">COFFEE</p>
          </motion.div>
        </section>

        {/* DUAL ORIGIN LIFT SECTIONS */}
        <div className="w-full px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-20 py-40">
          
          {/* Melbourne Side */}
          <motion.div style={{ y: leftColumnLift }} className="flex flex-col space-y-6">
            <div className="p-8 border border-white/5 bg-black/20 backdrop-blur-sm">
              <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase block mb-4">Origin 01</span>
              <h2 className="text-5xl font-serif italic mb-6">Melbourne</h2>
              <p className="text-gray-400 font-light leading-relaxed text-sm">
                Derived from the laneway culture of YMML. We've captured the 
                uncompromising specialty standards of Melbourne and made them 
                flight-ready. A tribute to the city that taught the world how to brew.
              </p>
            </div>
          </motion.div>

          {/* Montblanc Side */}
          <motion.div style={{ y: rightColumnLift }} className="flex flex-col space-y-6 md:mt-20">
            <div className="p-8 border border-white/5 bg-black/20 backdrop-blur-sm">
              <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase block mb-4">Origin 02</span>
              <h2 className="text-5xl font-serif italic mb-6">Montblanc</h2>
              <p className="text-gray-400 font-light leading-relaxed text-sm">
                The pinnacle of texture. Inspired by the dessert of the same name, 
                our cold brew features a velvety, snow-like creaminess that 
                elevates the bold espresso base to new heights.
              </p>
            </div>
          </motion.div>
        </div>

        {/* FINAL MANIFESTO */}
        <section className="h-screen flex items-center justify-center px-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-3xl text-center space-y-12"
          >
            <p className="text-2xl md:text-5xl font-serif leading-tight italic">
              "A signature blend of selected milk and precisely dialed premium espresso."
            </p>
            <div className="h-[1px] w-20 bg-white/20 mx-auto" />
            <p className="text-xs font-mono tracking-[0.5em] text-white/40 uppercase">
              Surabaya — Indonesia (WARR)
            </p>
          </motion.div>
        </section>

        {/* CALL TO ACTION */}
        <section className="h-screen flex flex-col items-center justify-center bg-[#1e1b6d] px-10">
          <h2 className="text-7xl font-serif italic mb-12">Take Flight.</h2>
          <Link href="/menu" className="group relative px-16 py-5 border border-white/20 hover:border-white transition-colors duration-500">
            <span className="relative z-10 text-[10px] tracking-[0.6em] font-mono">ORDER COLD BREW</span>
          </Link>
        </section>

      </div>
    </main>
  );
}