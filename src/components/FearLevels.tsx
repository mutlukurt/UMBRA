"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const levels = [
    {
        id: 1,
        title: "SPOOKY",
        description: "For those who enjoy a fright but want to sleep at night. Atmospheric scares, no touching.",
        image: "/images/fear1.png",
        color: "text-blue-400",
        borderColor: "border-blue-900",
    },
    {
        id: 2,
        title: "TERRIFYING",
        description: "Heart-pounding terror. Jump scares, intense audio, and actors who will get very close.",
        image: "/images/fear-level-2.webp",
        color: "text-orange-500",
        borderColor: "border-orange-900",
    },
    {
        id: 3,
        title: "NIGHTMARE",
        description: "Full contact. Psychological torment. You may be separated from your group. Waiver required.",
        image: "/images/fear-nightmare.webp",
        color: "text-red-600",
        borderColor: "border-red-900",
    },
];

export default function FearLevels() {
    return (
        <section id="fear" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Choose Your <span className="text-red-700">Fear Level</span>
                    </h2>
                    <p className="text-gray-400 text-sm tracking-widest uppercase">
                        How much can you handle?
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {levels.map((level, index) => (
                        <motion.div
                            key={level.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className={`group relative h-[600px] overflow-hidden rounded-2xl border ${level.borderColor} bg-gray-900`}
                        >
                            <Image
                                src={level.image}
                                alt={level.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-70 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                            <div className="absolute bottom-0 left-0 p-8 w-full text-center">
                                <div className={`text-6xl font-black mb-2 opacity-20 ${level.color}`}>
                                    0{level.id}
                                </div>
                                <h3 className={`font-bold text-3xl mb-4 uppercase tracking-wider ${level.color}`}>
                                    {level.title}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                                    {level.description}
                                </p>
                                <button className={`px-6 py-2 rounded-full border border-gray-600 text-gray-300 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all`}>
                                    Select Level
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
