"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
    {
        title: "LIVE ACTORS",
        description: "Interact with terrifying characters lurking in the dark.",
        image: "/images/actor-clown.webp",
    },
    {
        title: "THEMED ROOMS",
        description: "Explore a variety of rooms, each with its own spine-chilling theme.",
        image: "/images/room-haunted.webp",
    },
    {
        title: "SPECIAL EFFECTS",
        description: "Experience effects that blur the line between reality and nightmare.",
        image: "/images/effect-laser.webp",
    },
];

export default function Features() {
    return (
        <section id="what-awaits" className="py-24 bg-black relative z-10">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        What Awaits You
                    </h2>
                    <p className="text-gray-400 text-sm tracking-widest uppercase max-w-xl">
                        Enter a realm where nightmares come to life. Our haunted house features:
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group relative h-[500px] overflow-hidden rounded-2xl border border-gray-800"
                        >
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <h3 className="text-white font-bold text-xl mb-2 uppercase tracking-wider">
                                    {feature.title}:
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
