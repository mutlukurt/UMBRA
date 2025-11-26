"use client";

import { motion } from "framer-motion";

export default function Map() {
    return (
        <section id="map" className="py-24 bg-black relative">
            <div className="container mx-auto px-6 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Navigate the <span className="text-orange-800">Nightmare</span>
                    </h2>
                    <p className="text-gray-400 text-sm tracking-widest uppercase">
                        Don't get lost. You might never be found.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-4xl h-[500px] bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center justify-center relative overflow-hidden group"
                >
                    {/* Placeholder for Map Image */}
                    <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-20 grayscale group-hover:grayscale-0 transition-all duration-700" />
                    <div className="relative z-10 text-center p-8 bg-black/80 backdrop-blur-sm rounded-xl border border-gray-800">
                        <h3 className="text-2xl font-bold text-white mb-2 uppercase">Interactive Map</h3>
                        <p className="text-gray-400 mb-6">Coming Soon. Follow the screams.</p>
                        <button className="bg-orange-700 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold tracking-wider transition-colors">
                            DOWNLOAD PDF
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
