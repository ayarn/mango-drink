import { Product } from "@/data/products";
import { motion } from "framer-motion";
import { ShoppingBag, Truck, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";

interface Props {
    product: Product;
}

export default function BuyNowSection({ product }: Props) {
    return (
        <section className="py-32 px-6 relative overflow-hidden">
            {/* Background Glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-20 blur-[120px] pointer-events-none"
                style={{ background: `radial-gradient(circle, ${product.themeColor}, transparent 70%)` }}
            />

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="rounded-[2.5rem] overflow-hidden backdrop-blur-3xl bg-white/10 dark:bg-black/40 border border-white/20 shadow-2xl"
                >
                    <div className="grid grid-cols-1 md:grid-cols-5">
                        {/* Visual / Main CTA Side */}
                        <div className="md:col-span-3 p-10 md:p-14 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
                            {/* Dynamic Background for this side */}
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{ background: product.gradient }}
                            />

                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm font-medium mb-6">
                                    <Sparkles size={14} className="text-yellow-400" />
                                    <span>Premium Selection</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">{product.name}</h2>
                                <p className="text-xl opacity-70 font-light">{product.subName}</p>
                            </div>

                            <div className="relative z-10 mt-8">
                                <div className="flex items-baseline gap-2 mb-8">
                                    <span className="text-7xl font-bold tracking-tighter">{product.buyNowSection.price}</span>
                                    <span className="text-lg opacity-60 font-medium">{product.buyNowSection.unit}</span>
                                </div>

                                <button
                                    className="w-full py-5 rounded-2xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group relative overflow-hidden text-white"
                                    style={{ background: product.gradient }}
                                >
                                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                    <ShoppingBag className="relative z-10" />
                                    <span className="relative z-10">Add to Cart</span>
                                </button>
                                <p className="text-center text-xs opacity-50 mt-4">Free shipping on orders over ₹500</p>
                            </div>
                        </div>

                        {/* Details / Trust Side */}
                        <div className="md:col-span-2 p-10 md:p-14 bg-white/50 dark:bg-black/20 backdrop-blur-md flex flex-col justify-center space-y-10 border-t md:border-t-0 md:border-l border-white/10">
                            <div className="space-y-6">
                                <h3 className="font-bold text-sm uppercase tracking-widest opacity-50">Why Choose This?</h3>
                                <div className="flex flex-col gap-4">
                                    {product.buyNowSection.processingParams.map((param, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10 text-green-500">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            <span className="font-medium">{param}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6 pt-8 border-t border-white/10">
                                <div className="flex gap-4 items-start">
                                    <Truck className="shrink-0 opacity-60" size={20} />
                                    <div>
                                        <h4 className="font-bold text-sm mb-1">Fast Delivery</h4>
                                        <p className="text-xs opacity-60 leading-relaxed">{product.buyNowSection.deliveryPromise}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <ShieldCheck className="shrink-0 opacity-60" size={20} />
                                    <div>
                                        <h4 className="font-bold text-sm mb-1">Quality Guarantee</h4>
                                        <p className="text-xs opacity-60 leading-relaxed">{product.buyNowSection.returnPolicy}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
