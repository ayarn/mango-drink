import { Product } from "@/data/products";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

interface Props {
    product: Product;
    scrollYProgress: MotionValue<number>;
}

// Helper component for each text section
function OverlaySection({
    children,
    progress,
    range
}: {
    children: React.ReactNode;
    progress: MotionValue<number>;
    range: [number, number]
}) {
    const opacity = useTransform(
        progress,
        [range[0] - 0.05, range[0], range[1], range[1] + 0.05],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        progress,
        [range[0] - 0.05, range[0], range[1], range[1] + 0.05],
        [50, 0, 0, -50]
    );

    const scale = useTransform(
        progress,
        [range[0], range[1]],
        [0.9, 1]
    );

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
        >
            {children}
        </motion.div>
    );
}

export default function ProductTextOverlays({ product, scrollYProgress }: Props) {
    return (
        <div className="absolute inset-0 pointer-events-none z-10 h-full">
            {/* Section 1: Intro (0.0 - 0.2) */}
            <OverlaySection progress={scrollYProgress} range={[0.05, 0.2]}>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-black to-gray-400 dark:from-white dark:to-gray-500">
                    {product.section1.title}
                </h1>
                <p className="text-2xl md:text-3xl font-medium text-orange-500">
                    {product.section1.subtitle}
                </p>
            </OverlaySection>

            {/* Section 2: Details (0.25 - 0.45) */}
            <OverlaySection progress={scrollYProgress} range={[0.3, 0.5]}>
                <h2 className="text-5xl md:text-7xl font-bold mb-6 text-black dark:text-white">
                    {product.section2.title}
                </h2>
                <p className="text-xl md:text-2xl max-w-2xl text-gray-600 dark:text-gray-300">
                    {product.section2.subtitle}
                </p>
            </OverlaySection>

            {/* Section 3: Benefits (0.55 - 0.75) */}
            <OverlaySection progress={scrollYProgress} range={[0.6, 0.8]}>
                <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{ color: product.themeColor }}>
                    {product.section3.title}
                </h2>
                <p className="text-xl md:text-2xl max-w-2xl text-black dark:text-white">
                    {product.section3.subtitle}
                </p>
            </OverlaySection>

            {/* Section 4: Pure (0.85 - 1.0) */}
            <OverlaySection progress={scrollYProgress} range={[0.85, 0.95]}>
                <h2 className="text-5xl md:text-7xl font-black tracking-tight" >
                    {product.section4.title}
                </h2>
            </OverlaySection>
        </div>
    );
}
