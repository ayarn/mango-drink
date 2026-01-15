"use client";

import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import DetailsSection from "@/components/DetailsSection";
import FreshnessSection from "@/components/FreshnessSection";
import BuyNowSection from "@/components/BuyNowSection";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Home() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const product = products[currentProductIndex];

  // Scroll Reset on change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentProductIndex]);

  const handleNext = () => {
    setCurrentProductIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setCurrentProductIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const setIndex = (index: number) => {
    setCurrentProductIndex(index);
  }

  return (
    <main className="min-h-screen transition-colors duration-1000 ease-in-out" style={{
      // We set the background logic in globals.css to read from body or here
      // But for transitions, we can also apply it to the main container
      backgroundColor: "var(--background)"
    }}>
      <Navbar />

      {/* Global Theme Styles Injection */}
      <style jsx global>{`
        body {
            --product-gradient: ${product.gradient};
        }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* 1. Scrollytelling Section */}
          <div className="relative">
            <ProductBottleScroll product={product} />
          </div>

          {/* 2. Details Section */}
          <div className="bg-white dark:bg-black relative z-10 rounded-t-[3rem] -mt-24 shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
            <DetailsSection product={product} />
          </div>

          {/* 3. Freshness Section */}
          <div className="bg-white dark:bg-black relative z-10">
            <FreshnessSection product={product} />
          </div>

          {/* 4. Buy Now Section */}
          <div className="bg-gray-50 dark:bg-zinc-900 relative z-10 pb-24">
            <BuyNowSection product={product} />

            {/* Slanted Next Button */}
            <div className="max-w-4xl mx-auto px-6 mt-12 mb-24 relative group cursor-pointer" onClick={handleNext}>
              <div
                className="absolute inset-0 transform -skew-x-12 translate-y-2 translate-x-2 rounded-xl transition-transform group-hover:translate-y-3 group-hover:translate-x-3"
                style={{ backgroundColor: products[(currentProductIndex + 1) % products.length].themeColor, opacity: 0.3 }}
              />
              <div
                className="relative h-32 flex items-center justify-between p-8 transform -skew-x-12 rounded-xl text-white overflow-hidden transition-all group-hover:-translate-y-1 group-hover:-translate-x-1 hover:shadow-2xl"
                style={{ background: products[(currentProductIndex + 1) % products.length].gradient }}
              >
                <div>
                  <p className="font-bold opacity-80 uppercase tracking-widest text-sm mb-1">Next Flavor</p>
                  <h3 className="text-3xl font-black">{products[(currentProductIndex + 1) % products.length].name}</h3>
                </div>
                <ChevronRight size={48} className="transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </div>

          <Footer />
        </motion.div>
      </AnimatePresence>

      {/* Fixed Navigation Controls */}
      <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center items-center pointer-events-none">
        <div className="flex items-center gap-4 bg-black/80 backdrop-blur-md p-2 rounded-full pointer-events-auto shadow-2xl border border-white/10">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setIndex(i)}
              className={clsx(
                "px-4 py-2 rounded-full text-sm font-bold transition-all",
                currentProductIndex === i
                  ? "bg-white text-black shadow-lg"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {p.name.split(" ")[1]} {/* Displays 'Mango', 'Chocolate' etc. */}
            </button>
          ))}
        </div>
      </div>

      <div className="fixed top-1/2 left-8 -translate-y-1/2 z-40 hidden md:block">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all hover:scale-110 border border-white/10"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="fixed top-1/2 right-8 -translate-y-1/2 z-40 hidden md:block">
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all hover:scale-110 border border-white/10"
        >
          <ArrowRight size={24} />
        </button>
      </div>
    </main>
  );
}
