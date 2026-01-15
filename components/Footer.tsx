export default function Footer() {
    return (
        <footer className="bg-black text-white py-16 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                        Nano Banana
                    </span>
                    <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                        The future of freshness. Cold-pressed, HPP treated, and delivered correctly to your door.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Shop</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors">Cream Mango</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Dutch Chocolate</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Ruby Pomegranate</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Variety Pack</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Support</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Shipping</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Stay Fresh</h4>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                        />
                        <button className="px-4 py-2 bg-orange-500 rounded-lg font-bold text-sm hover:bg-orange-600 transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 flex justify-between text-xs text-gray-500">
                <p>© 2024 Nano Banana Inc. All rights reserved.</p>
                <div className="flex gap-4">
                    <span className="hover:text-gray-300 cursor-pointer">Privacy</span>
                    <span className="hover:text-gray-300 cursor-pointer">Terms</span>
                </div>
            </div>
        </footer>
    );
}
