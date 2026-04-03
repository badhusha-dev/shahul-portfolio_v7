import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChartLine, FaLightbulb, FaTools, FaCheckCircle } from 'react-icons/fa';
import Section from '../../common/Section/Section';
import './Projects.scss';

const Projects = () => {
    const projects = [
        {
            title: 'Gold Savings & Ar-Rahnu Platform',
            tech: ['Spring Boot', 'Thymeleaf', 'RBAC', 'MySQL', 'Redis'],
            image: 'https://images.unsplash.com/photo-1611956698730-b4b12fe2e3dc?auto=format&fit=crop&q=80&w=800',
            problem: 'Traditional pawnbroking and gold savings operations were paper-based, slow, and lacked transparent security audits.',
            solution: 'Architected an end-to-end digital platform for Islamic pawnbroking with real-time gold valuation, loan origination, and a multi-tiered approval workflow.',
            impact: 'Reduced loan processing time by 60%, serving over 10,000 active users with strict role-based access control preventing financial fraud.',
            github: 'https://github.com/badhusha-dev',
            live: '#'
        },
        {
            title: 'Retail POS System (RESTful API)',
            tech: ['Spring Boot', 'React', 'MySQL', 'JWT', 'Docker'],
            image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800',
            problem: 'Retail chains struggled with distributed inventory sync issues resulting in overselling and inaccurate financial reporting.',
            solution: 'Developed a high-performance POS backend that processes unified billing, automated stock synchronization, and robust returns management over secure REST APIs.',
            impact: 'Achieved 99.9% API uptime, syncing thousands of SKUs across 15+ branches in near real-time without data collision.',
            github: 'https://github.com/badhusha-dev',
            live: '#'
        },
        {
            title: 'E-Commerce Management System',
            tech: ['React', 'Shopify APIs', 'Kafka', 'Spring Boot', 'PostgreSQL'],
            image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
            problem: 'A rapidly growing e-commerce merchant lacked a unified admin view, leading to delayed fulfillment and dropped events from Shopify webhooks.',
            solution: 'Built scalable modular dashboards integrated directly with Shopify APIs. Implemented Kafka-based event sourcing to reliably pipeline checkout workflows.',
            impact: 'Processed up to 5,000+ daily events error-free, increasing order fulfillment speed by 40% and freeing up logistics teams.',
            github: 'https://github.com/badhusha-dev',
            live: '#'
        }
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    };

    return (
        <Section id="projects" title="Featured Case Studies" className="projects-section">
            <div className="projects-timeline">
                {projects.map((project, index) => (
                    <motion.article 
                        key={index} 
                        className="project-case-study"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <div className="project-image-wrapper">
                            <div className="project-image-overlay"></div>
                            <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                            <div className="project-links">
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn" aria-label="GitHub">
                                    <FaGithub /> Code
                                </a>
                                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-btn primary" aria-label="Live Demo">
                                    <FaExternalLinkAlt /> Live Demo
                                </a>
                            </div>
                        </div>

                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <div className="project-tags">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="tech-tag">{t}</span>
                                ))}
                            </div>

                            <div className="project-details">
                                <div className="detail-group">
                                    <b className="detail-label"><FaCheckCircle className="icon problem" /> The Problem:</b>
                                    <p>{project.problem}</p>
                                </div>
                                <div className="detail-group">
                                    <b className="detail-label"><FaLightbulb className="icon solution" /> The Solution:</b>
                                    <p>{project.solution}</p>
                                </div>
                                <div className="detail-group highlight-impact">
                                    <b className="detail-label"><FaChartLine className="icon impact" /> The Impact:</b>
                                    <p>{project.impact}</p>
                                </div>
                            </div>
                        </div>
                    </motion.article>
                ))}
            </div>
        </Section>
    );
};

export default Projects;
