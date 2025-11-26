"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "Is there an age limit?",
        answer: "Yes. We recommend ages 13+ for the Spooky level, and 16+ for Terrifying and Nightmare levels. Anyone under 16 must be accompanied by an adult.",
    },
    {
        question: "Will the actors touch me?",
        answer: "Only if you choose the 'Nightmare' fear level. For Spooky and Terrifying levels, actors will get close but will not make physical contact.",
    },
    {
        question: "Can I leave if I get too scared?",
        answer: "Yes. There are 'Chicken Exits' marked throughout the maze. However, once you leave, there is no re-entry.",
    },
    {
        question: "Is it wheelchair accessible?",
        answer: "Most of the maze is accessible, but some areas in the 'Themed Rooms' section may have uneven terrain. Please contact us for specific arrangements.",
    },
    {
        question: "Are there strobe lights?",
        answer: "Yes. We use strobe lights, fog machines, and loud sound effects extensively. Do not enter if you have photosensitive epilepsy or heart conditions.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-gray-200 uppercase tracking-tighter mb-4">
                        Frequently Asked <span className="text-gray-600">Nightmares</span>
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-gray-800 rounded-lg overflow-hidden bg-black"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex justify-between items-center p-6 text-left hover:bg-zinc-900 transition-colors"
                            >
                                <span className="font-bold text-gray-200 uppercase tracking-wider">{faq.question}</span>
                                {openIndex === index ? <Minus className="text-orange-600" /> : <Plus className="text-gray-500" />}
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-gray-900">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
