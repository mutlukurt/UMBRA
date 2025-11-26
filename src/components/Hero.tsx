"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.png"
                    alt="Haunted House"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/90" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-left">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="max-w-4xl"
                >
                    <p className="text-gray-400 text-sm tracking-[0.3em] mb-4 uppercase">
                        If you dare enter
                    </p>
                    <h1 className="text-7xl md:text-9xl font-black text-gray-200 leading-[0.9] tracking-tighter mb-8">
                        THE <br />
                        <span className="text-gray-300">HAUNTED</span> <br />
                        MAZE
                    </h1>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mt-12">
                        <div className="flex gap-4">
                            <button className="bg-orange-700 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold tracking-wider transition-all transform hover:scale-105">
                                BUY TICKETS NOW
                            </button>
                            <button className="border border-gray-400 hover:border-white text-gray-300 hover:text-white px-8 py-3 rounded-full font-bold tracking-wider transition-all">
                                LEARN MORE
                            </button>
                        </div>

                        <div className="max-w-md text-gray-400 text-sm leading-relaxed border-l-2 border-orange-700 pl-6">
                            <h3 className="text-orange-600 font-bold mb-2 uppercase tracking-wider">
                                Experience the fright of your life
                            </h3>
                            <p>
                                Welcome to the ultimate haunted experience that will test your courage and haunt your dreams. Step into a world of shadows and whispers where every corner holds a new terror.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
