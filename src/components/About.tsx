"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-gray-200 uppercase tracking-tighter mb-6">
                        The Legend of <br />
                        <span className="text-orange-600">UMBRA</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        Built on the ruins of the old Blackwood Asylum, UMBRA has a history steeped in darkness. Locals say the screams of the past still echo through the halls.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        We've recreated the asylum's most terrifying wards. Are you brave enough to face the patients who never left?
                    </p>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 relative h-[400px] rounded-lg overflow-hidden"
                >
                    <Image
                        src="/images/about-asylum.webp"
                        alt="Inside Shadow Hollow"
                        fill
                        className="object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </motion.div>
            </div>
        </section>
    );
}
