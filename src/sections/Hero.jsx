import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, Shield, Terminal } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-purple/10 via-primary to-primary z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-accent-cyan font-mono text-lg mb-4 tracking-wider">
                        <span className="text-accent-purple">&lt;</span> SYSTEM_READY <span className="text-accent-purple">/&gt;</span>
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-6"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">
                        Venkata Raman V
                    </h1>
                    <div className="h-1 w-32 mx-auto bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"></div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mb-8 relative inline-block"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-300 glitch-text" data-text="Cybersecurity Student & Full-Stack Developer">
                        Cybersecurity Student & Full-Stack Developer
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-gray-400 max-w-2xl mx-auto text-lg mb-10 font-mono"
                >
                    "I build secure applications and break insecure ones."
                    <br />
                    <span className="text-accent-purple">Pentesting</span> • <span className="text-accent-cyan">Web Dev</span> • <span className="text-white">Automations</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="flex flex-col sm:flex-row justify-center gap-4"
                >
                    <a
                        href="/resume.png"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-md border border-accent-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all duration-300"
                    >
                        <div className="absolute inset-0 w-0 bg-accent-purple transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
                        <span className="relative flex items-center gap-2 font-mono">
                            <FileText className="w-5 h-5" /> View Resume
                        </span>
                    </a>

                    <a
                        href="https://github.com/Ideal-72"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-md border border-gray-700 text-white hover:border-accent-cyan transition-all duration-300"
                    >
                        <div className="absolute inset-0 w-0 bg-accent-cyan transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
                        <span className="relative flex items-center gap-2 font-mono">
                            <Github className="w-5 h-5" /> GitHub
                        </span>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/venkat-v-298431267/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-md border border-gray-700 text-white hover:border-blue-500 transition-all duration-300"
                    >
                        <div className="absolute inset-0 w-0 bg-blue-500 transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
                        <span className="relative flex items-center gap-2 font-mono">
                            <Linkedin className="w-5 h-5" /> LinkedIn
                        </span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
