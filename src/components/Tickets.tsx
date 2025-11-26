"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tickets = [
    {
        name: "General Admission",
        price: 29,
        features: ["Access to Main Maze", "Spooky Fear Level", "Standard Queue"],
        recommended: false,
    },
    {
        name: "Fast Pass",
        price: 49,
        features: ["Access to Main Maze", "All Fear Levels", "Skip the Line", "Free Drink"],
        recommended: true,
    },
    {
        name: "VIP Experience",
        price: 89,
        features: ["Unlimited Access", "Nightmare Fear Level", "Backstage Tour", "Exclusive Merch", "Photo with Actors"],
        recommended: false,
    },
];

export default function Tickets() {
    return (
        <section id="tickets" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Get Your <span className="text-orange-600">Pass</span>
                    </h2>
                    <p className="text-gray-400 text-sm tracking-widest uppercase">
                        Limited tickets available per night.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {tickets.map((ticket, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative p-8 rounded-2xl border ${ticket.recommended ? "border-orange-600 bg-zinc-900" : "border-gray-800 bg-black"
                                } flex flex-col`}
                        >
                            {ticket.recommended && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wider">{ticket.name}</h3>
                            <div className="text-5xl font-black text-gray-200 mb-8">
                                ${ticket.price}
                                <span className="text-lg font-normal text-gray-500">/person</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-grow">
                                {ticket.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-gray-400 text-sm">
                                        <Check size={16} className="text-orange-600 mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button
                                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider transition-all ${ticket.recommended
                                        ? "bg-orange-600 hover:bg-orange-700 text-white"
                                        : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                                    }`}
                            >
                                Buy Now
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
