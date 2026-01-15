import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
    product: Product;
}

export default function FreshnessSection({ product }: Props) {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            {/* Background with subtle gradient */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    background: `radial-gradient(circle at 50% 50%, ${product.themeColor}, transparent 70%)`
                }}
            />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span
                        className="inline-block px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-6 border"
                        style={{
                            color: product.themeColor,
                            borderColor: `${product.themeColor}40`,
                            backgroundColor: `${product.themeColor}10`
                        }}
                    >
                        PROCESS
                    </span>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">
                        {product.freshnessSection.title}
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed font-light"
                >
                    {product.freshnessSection.description}
                </motion.p>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {product.features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                            className="p-6 rounded-2xl bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-white/20 dark:border-white/5"
                        >
                            <div className="h-2 w-2 rounded-full mb-4 mx-auto" style={{ backgroundColor: product.themeColor }} />
                            <p className="font-semibold">{feature}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
