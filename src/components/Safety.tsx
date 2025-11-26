"use client";

import { motion } from "framer-motion";
import { ShieldAlert, HeartPulse, Ban, Footprints } from "lucide-react";

const rules = [
    {
        icon: Ban,
        title: "No Touching",
        description: "Do not touch the actors or props. They will not touch you unless you select the Nightmare level.",
    },
    {
        icon: HeartPulse,
        title: "Health Warning",
        description: "Not recommended for pregnant women or those with heart conditions or epilepsy.",
    },
    {
        icon: Footprints,
        title: "Stay on Path",
        description: "Follow the marked path. Do not run. Do not hide in the sets.",
    },
    {
        icon: ShieldAlert,
        title: "Zero Tolerance",
        description: "Harassment of actors or staff will result in immediate ejection without refund.",
    },
];

export default function Safety() {
    return (
        <section id="safety" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Rules of <span className="text-red-700">Survival</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {rules.map((rule, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-black p-8 rounded-2xl border border-gray-800 text-center hover:border-red-900 transition-colors group"
                        >
                            <div className="w-16 h-16 mx-auto bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-900/20 transition-colors">
                                <rule.icon size={32} className="text-gray-400 group-hover:text-red-600 transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{rule.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {rule.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
