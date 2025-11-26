"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-8">
                            Summon <span className="text-orange-600">Us</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                            Have questions? Need to book a private event? Or just want to warn us about what you saw in the shadows? Reach out... if you dare.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <MapPin className="text-orange-600 mt-1" size={24} />
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wider mb-1">Location</h4>
                                    <p className="text-gray-500">666 Blackwood Lane, UMBRA, MA 01970</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <Mail className="text-orange-600 mt-1" size={24} />
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wider mb-1">Email</h4>
                                    <p className="text-gray-500">help@umbra.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <Phone className="text-orange-600 mt-1" size={24} />
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wider mb-1">Phone</h4>
                                    <p className="text-gray-500">(555) 666-FEAR</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 bg-zinc-900 p-8 rounded-2xl border border-gray-800"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">Name</label>
                                    <input type="text" className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-orange-600 outline-none transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">Email</label>
                                    <input type="email" className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-orange-600 outline-none transition-colors" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">Subject</label>
                                <input type="text" className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-orange-600 outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2">Message</label>
                                <textarea rows={4} className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-orange-600 outline-none transition-colors" />
                            </div>
                            <button className="w-full bg-white hover:bg-gray-200 text-black font-bold py-4 rounded-lg uppercase tracking-wider transition-colors">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
