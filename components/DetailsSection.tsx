import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
    product: Product;
}

export default function DetailsSection({ product }: Props) {
    return (
        <section className="py-24 px-6 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex-1"
                >
                    <div
                        className="w-full aspect-square rounded-3xl overflow-hidden shadow-2xl relative"
                        style={{
                            background: `linear-gradient(135deg, ${product.themeColor}20 0%, ${product.themeColor}05 100%)`,
                        }}
                    >
                        {product.detailsSection.detailsImage ? (
                            <img
                                src={product.detailsSection.detailsImage}
                                alt={product.detailsSection.imageAlt}
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold opacity-10 text-current">
                                {product.detailsSection.imageAlt}
                            </div>
                        )}

                        {/* Decorative blob only if no image */}
                        {!product.detailsSection.detailsImage && (
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 blur-3xl rounded-full opacity-30"
                                style={{ backgroundColor: product.themeColor }}
                            />
                        )}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 space-y-8"
                >
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                        {product.detailsSection.title}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {product.detailsSection.description}
                    </p>

                    <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-100 dark:border-gray-800">
                        {product.stats.map((stat, i) => (
                            <div key={i}>
                                <div className="text-3xl font-bold mb-1">{stat.val}</div>
                                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
