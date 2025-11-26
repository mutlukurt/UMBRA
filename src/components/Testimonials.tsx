"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Survivor",
        content: "I've never been so scared in my life. The actors are too real. I swear one of them followed me home.",
        rating: 5,
    },
    {
        name: "Mike Ross",
        role: "Horror Fanatic",
        content: "Finally, a haunted house that doesn't rely on cheap jump scares. The atmosphere is suffocating. 10/10.",
        rating: 5,
    },
    {
        name: "Emily Chen",
        role: "First Timer",
        content: "I cried. I literally cried. And I loved every second of it. The 'Nightmare' level is no joke.",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section id="testimonial" className="py-24 bg-zinc-950 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Survivors <span className="text-gray-600">Speak</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="bg-black border border-gray-800 p-8 rounded-2xl relative"
                        >
                            <div className="flex gap-1 mb-6 text-orange-600">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-300 text-lg italic mb-8 leading-relaxed">
                                "{t.content}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-800 rounded-full overflow-hidden relative">
                                    {/* Placeholder for avatar */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-black" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">{t.name}</h4>
                                    <p className="text-gray-500 text-xs uppercase tracking-widest">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
