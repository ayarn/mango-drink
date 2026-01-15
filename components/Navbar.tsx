"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag } from "lucide-react"; // Or use a custom SVG if preferred
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    // Transform background opacity based on scroll
    const headerBg = useTransform(
        scrollY,
        [0, 50],
        ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]
    );

    const headerBorder = useTransform(
        scrollY,
        [0, 50],
        ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.2)"]
    );

    const headerBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);

    // Hide navbar after scrolling down a bit (50px to 150px)
    const headerY = useTransform(
        scrollY,
        [50, 150],
        [0, -100]
    );

    useEffect(() => {
        return scrollY.on("change", (latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.header
            style={{
                backgroundColor: headerBg,
                borderColor: headerBorder,
                backdropFilter: headerBlur,
                y: headerY, // Apply vertical translation
            }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-300 border-b border-transparent"
        >
            <div className="flex items-center gap-2">
                {/* Custom Logo SVG */}
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-orange-500"
                >
                    <path
                        d="M10 2L14 10L10 18L6 10L10 2Z"
                        fill="currentColor"
                        className="animate-pulse"
                    />
                    <path
                        d="M16 26C22.0751 26 27 21.0751 27 15C27 12 25 2 25 2S16 8 16 15C16 21.0751 16 26 16 26Z"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                </svg>
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                    Nano Banana
                </span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
                <Link href="#" className="font-medium text-black/70 dark:text-white/70 hover:text-orange-500 transition-colors">
                    Shop
                </Link>
                <Link href="#" className="font-medium text-black/70 dark:text-white/70 hover:text-orange-500 transition-colors">
                    Our Story
                </Link>
                <Link href="#" className="font-medium text-black/70 dark:text-white/70 hover:text-orange-500 transition-colors">
                    Sustainability
                </Link>
            </nav>

            <button className="group relative px-6 py-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                <span className="relative z-10 flex items-center gap-2">
                    Order Now <ShoppingBag size={16} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
        </motion.header>
    );
}
