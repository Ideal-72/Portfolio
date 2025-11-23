import React from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Code, Video } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-primary relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="text-accent-purple">01.</span> About Me
                    </h2>
                    <div className="h-1 w-20 bg-accent-cyan rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-300 space-y-6 text-lg leading-relaxed"
                    >
                        <p>
                            I am a <span className="text-accent-cyan font-semibold">Cybersecurity Student</span> and <span className="text-accent-purple font-semibold">Full-Stack Developer</span> with a passion for understanding how systems work—and how to break them. My journey involves a mix of offensive security, CTFs, and building secure, scalable applications.
                        </p>
                        <p>
                            Beyond code and exploits, I have a background in <span className="text-white font-semibold">video editing</span>, which gives me a unique perspective on visual storytelling and attention to detail.
                        </p>
                        <p>
                            I thrive in environments that require adaptability, team collaboration, and creative problem-solving. Whether it's patching a vulnerability or deploying a full-stack app, I'm always ready for the next challenge.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-6">
                            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <Shield className="w-4 h-4 text-accent-purple" />
                                <span className="text-sm font-mono">Offensive Security</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <Code className="w-4 h-4 text-accent-cyan" />
                                <span className="text-sm font-mono">Full-Stack Dev</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <Video className="w-4 h-4 text-pink-500" />
                                <span className="text-sm font-mono">Video Editing</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-gray-900 rounded-lg p-6 border border-gray-800">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="font-mono text-sm text-gray-400 space-y-2">
                                <p><span className="text-accent-purple">const</span> <span className="text-yellow-300">venkata</span> = <span className="text-accent-purple">new</span> <span className="text-blue-400">Developer</span>();</p>
                                <p>venkata.<span className="text-blue-300">focus</span> = [<span className="text-green-300">"Security"</span>, <span className="text-green-300">"Development"</span>];</p>
                                <p>venkata.<span className="text-blue-300">location</span> = <span className="text-green-300">"Earth"</span>;</p>
                                <p><span className="text-gray-500">// Always learning, always evolving</span></p>
                                <p>venkata.<span className="text-blue-300">status</span> = <span className="text-green-300">"Ready to work"</span>;</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
