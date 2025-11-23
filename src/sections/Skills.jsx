import React from 'react';
import { motion } from 'framer-motion';

const skills = {
    "Cybersecurity": [
        "Reverse Engineering", "Binary Exploitation", "Web Exploitation",
        "Cryptography", "Forensics", "Network Security"
    ],
    "Programming": [
        "C", "Python", "Node.js", "Next.js",
        "Express.js", "MongoDB", "discord.js"
    ],
    "Tools": [
        "Burp Suite", "Metasploit", "Wireshark", "Ghidra",
        "Hydra", "SQLMap", "Pwntools", "John the Ripper"
    ],
    "Soft Skills": [
        "Adaptability", "Team Collaboration",
        "Problem-Solving", "Time Management"
    ]
};

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-primary relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="text-accent-purple">03.</span> Skills & Tools
                    </h2>
                    <div className="h-1 w-20 bg-accent-cyan rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-[#111] rounded-xl p-6 border border-gray-800 hover:border-accent-purple/30 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-accent-cyan mb-6 font-mono">
                                &lt;{category} /&gt;
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {items.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-sm font-medium border border-white/10 hover:border-accent-purple/50 hover:text-white transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
