import React from 'react';
import { motion } from 'framer-motion';
import { FaServer, FaCode, FaRocket, FaHandshake } from 'react-icons/fa';
import Button from '../../common/Button/Button';
import Section from '../../common/Section/Section';
import './HireMe.scss';

const HireMe = () => {
    const services = [
        {
            icon: <FaServer />,
            title: 'Scalable Backend APIs',
            desc: 'Designing robust microservices & REST APIs with Spring Boot.'
        },
        {
            icon: <FaCode />,
            title: 'Full-Stack Web Apps',
            desc: 'Building responsive interfaces using React & modern tools.'
        },
        {
            icon: <FaRocket />,
            title: 'Performance Tuning',
            desc: 'Optimizing databases, caching layers, and CI/CD pipelines.'
        },
        {
            icon: <FaHandshake />,
            title: 'System Improvements',
            desc: 'Refactoring and migrating legacy monolithic systems safely.'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: 'spring' } }
    };

    return (
        <Section id="hire-me" className="hire-me-section">
            <div className="hire-container container">
                <motion.div 
                    className="hire-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Let’s Work Together 🚀</h2>
                    <p>
                        I'm currently available for full-time opportunities, high-impact freelance projects, and remote contracting.
                        Here is how I can bring immediate value to your organization:
                    </p>
                </motion.div>

                <motion.div 
                    className="hire-services"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {services.map((svc, idx) => (
                        <motion.div key={idx} className="service-card" variants={itemVariants}>
                            <div className="service-icon">{svc.icon}</div>
                            <h3>{svc.title}</h3>
                            <p>{svc.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div 
                    className="hire-cta"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="cta-box">
                        <h3>Ready to build something amazing?</h3>
                        <p>Get in touch and let's craft a solution tailored to your goals.</p>
                        <Button href="#contact" variant="primary">Start a Conversation</Button>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};

export default HireMe;
