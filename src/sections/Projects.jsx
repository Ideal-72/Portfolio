import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const projects = [
    {
        title: "Ransomware Detection System",
        description: "A robust system designed to detect and prevent ransomware attacks using layered defense mechanisms and behavioral analysis.",
        tech: ["Python", "Machine Learning", "Windows API"],
        github: "https://github.com/Ideal-72",
        color: "text-red-400"
    },
    {
        title: "Reconic Discord Bot",
        description: "Custom economy and utility bot for Discord communities, improving engagement through gamification and automated moderation.",
        tech: ["Node.js", "Discord.js", "MongoDB"],
        github: "https://github.com/Ideal-72",
        color: "text-accent-purple"
    },
    {
        title: "Food Order Management",
        description: "A CLI-based application for managing food orders, inventory, and billing, demonstrating core programming concepts.",
        tech: ["Python", "CLI", "File Handling"],
        github: "https://github.com/Ideal-72",
        color: "text-orange-400"
    },
    {
        title: "Nova: PDF to Audio",
        description: "An accessibility tool converting text and PDF documents into natural-sounding audio with a user-friendly GUI.",
        tech: ["Python", "Tkinter", "TTS API"],
        github: "https://github.com/Ideal-72",
        color: "text-accent-cyan"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-[#0f0f0f]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="text-accent-purple">02.</span> Projects
                    </h2>
                    <div className="h-1 w-20 bg-accent-cyan rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-primary border border-gray-800 rounded-xl p-6 hover:border-accent-purple/50 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <Folder className={`w-10 h-10 ${project.color}`} />
                                    <div className="flex gap-4">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                            <Github className="w-5 h-5" />
                                        </a>
                                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 mb-6 flex-grow">
                                    {project.description}
                                </p>

                                <ul className="flex flex-wrap gap-3 text-sm font-mono text-gray-500">
                                    {project.tech.map((tech, i) => (
                                        <li key={i} className="text-accent-purple/80">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
