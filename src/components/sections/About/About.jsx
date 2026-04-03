import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import Section from '../../common/Section/Section';
import './About.scss';

const About = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const testimonials = [
        {
            name: "John Doe",
            role: "Engineering Manager at TechCorp",
            text: "Shahul is a brilliant developer who successfully transformed our legacy systems into a modern microservices architecture. His attention to detail is unmatched."
        },
        {
            name: "Sarah Lee",
            role: "Product Owner",
            text: "Working with Shahul was fantastic. He consistently delivers high-quality, scalable backend APIs while understanding the business impact behind every feature."
        }
    ];

    return (
        <Section id="about" title="My Journey" className="about-section">
            <div className="about-container">
                <motion.div 
                    className="about-story"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <h3>The Evolution: VB.NET to Modern Full-Stack</h3>
                    <p>
                        My programming journey started on the older tech stack, writing monolithic software in <strong>VB.NET</strong>. 
                        I quickly realized the future was in scalable, web-based, cloud-native solutions, which ignited an intense passion to modernize my skill set.
                    </p>
                    <p>
                        Today, I am a <strong>Senior Full Stack Developer</strong> architecting enterprise systems using <strong>Java Spring Boot, Microservices, and React</strong>. 
                        I thrive in transforming slow, legacy applications into high-performance, robust, and beautiful products that power real-world financial and retail operations.
                    </p>
                </motion.div>

                <motion.div 
                    className="about-stats"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <h3>My GitHub Activity</h3>
                    <div className="github-stats-wrapper">
                        {/* Notice we dynamically target theme according to light/dark modes generally, utilizing a transparent background API */}
                        <img 
                            src="https://github-readme-stats.vercel.app/api?username=badhusha-dev&show_icons=true&theme=transparent&hide_border=true&title_color=6366f1&text_color=888888" 
                            alt="Shahul's GitHub Stats" 
                            className="github-stats-image"
                        />
                        <img 
                            src="https://github-readme-streak-stats.herokuapp.com/?user=badhusha-dev&theme=transparent&hide_border=true&title_color=6366f1&text_color=888888" 
                            alt="Shahul's GitHub Streak" 
                            className="github-stats-image"
                        />
                    </div>
                </motion.div>

                <motion.div 
                    className="about-testimonials"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <h3>What People Say</h3>
                    <div className="testimonials-grid">
                        {testimonials.map((t, idx) => (
                            <div key={idx} className="testimonial-card">
                                <FaQuoteLeft className="quote-icon" />
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{t.name.charAt(0)}</div>
                                    <div className="author-info">
                                        <h4>{t.name}</h4>
                                        <span>{t.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};

export default About;
