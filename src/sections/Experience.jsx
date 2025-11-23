import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-[#0f0f0f]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Experience Column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="text-accent-purple">04.</span> Experience
                            </h2>
                            <div className="h-1 w-20 bg-accent-cyan rounded-full"></div>
                        </motion.div>

                        <div className="space-y-12 border-l-2 border-gray-800 ml-3 pl-8 relative">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-0 p-2 bg-[#0f0f0f] border-2 border-accent-purple rounded-full text-accent-purple">
                                    <Briefcase className="w-4 h-4" />
                                </span>
                                <h3 className="text-xl font-bold text-white">Freelance Full-Stack Developer</h3>
                                <p className="text-accent-cyan font-mono text-sm mb-2">2024 - Present</p>
                                <p className="text-gray-400">
                                    Built 5+ client websites, improved UI/UX, and reduced bounce rate by 40% through performance optimization and modern design practices.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-0 p-2 bg-[#0f0f0f] border-2 border-accent-purple rounded-full text-accent-purple">
                                    <Video className="w-4 h-4" />
                                </span>
                                <h3 className="text-xl font-bold text-white">Freelance Video Editor</h3>
                                <p className="text-accent-cyan font-mono text-sm mb-2">2020 - Present</p>
                                <p className="text-gray-400">
                                    Managed full post-production workflow from raw footage to final delivery, ensuring high-quality visual storytelling and client satisfaction.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="text-accent-purple">05.</span> Education
                            </h2>
                            <div className="h-1 w-20 bg-accent-cyan rounded-full"></div>
                        </motion.div>

                        <div className="space-y-12 border-l-2 border-gray-800 ml-3 pl-8 relative">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-0 p-2 bg-[#0f0f0f] border-2 border-accent-cyan rounded-full text-accent-cyan">
                                    <GraduationCap className="w-4 h-4" />
                                </span>
                                <h3 className="text-xl font-bold text-white">SRM IST Trichy</h3>
                                <p className="text-accent-purple font-mono text-sm mb-2">B.Tech., Cybersecurity</p>
                                <p className="text-gray-400 mb-2">CGPA: 8.28</p>
                                <p className="text-gray-500 text-sm">
                                    Specialized in Network Security, Cryptography, and Ethical Hacking.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

import { Video } from 'lucide-react'; // Import Video icon locally for this file
export default Experience;
