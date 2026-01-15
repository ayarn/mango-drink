"use client";

import { Product } from "@/data/products";
import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ProductTextOverlays from "./ProductTextOverlays";

interface Props {
    product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Setup Scroll
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll progress (0 to 1) to frame index (0 to 119/max)
    // Using 180 frames as existing mango assets are ~192, prompt said 120. 
    // We'll try to load up to 120 to match spec, or more if available.
    const FRAME_COUNT = 120;

    const currentIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, FRAME_COUNT - 1]
    );

    // 2. Load Images
    useEffect(() => {
        setIsLoaded(false);
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // Assuming user assets are renamed 1.jpg, 2.jpg etc. and are JPEGs based on available assets.
            // If prompt strictness for webp is required, change extension. 
            // Given 'use available assets', we default to jpg but fallbacks would be nice in a real app.
            img.src = `${product.folderPath}/${i}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [product.folderPath]);

    // 3. Render Canvas
    useEffect(() => {
        const render = () => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            if (!canvas || !ctx || images.length === 0) return;

            // Get current frame index
            const idx = Math.min(
                FRAME_COUNT - 1,
                Math.max(0, Math.floor(currentIndex.get()))
            );

            const img = images[idx];
            if (!img) return;

            // Resize logic (contain)
            // We set canvas internal resolution to match image or high res
            // But here we rely on CSS for size, and internal for quality
            const dpr = window.devicePixelRatio || 1;

            // Use container dimensions
            const rect = canvas.getBoundingClientRect();

            // Update canvas resolution only if changed to avoid flicker
            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
                ctx.scale(dpr, dpr);
            }

            // Draw 'contain' object fit
            ctx.clearRect(0, 0, rect.width, rect.height);

            const hRatio = rect.width / img.width;
            const vRatio = rect.height / img.height;
            const ratio = Math.min(hRatio, vRatio);

            const centerShift_x = (rect.width - img.width * ratio) / 2;
            const centerShift_y = (rect.height - img.height * ratio) / 2;

            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );

            requestAnimationFrame(render);
        };

        const requestId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(requestId);
    }, [currentIndex, images, isLoaded]); // Re-run if images change or load

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-transparent">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                {/* Background elements if needed */}
                <div
                    className="absolute inset-0 transition-colors duration-1000 ease-in-out -z-10"
                    style={{
                        background: `radial-gradient(circle at center, ${product.themeColor}10, transparent 60%)`
                    }}
                />

                {/* Canvas */}
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-contain max-w-full max-h-screen"
                />

                {/* Text Overlays driven by same scroll */}
                <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}
