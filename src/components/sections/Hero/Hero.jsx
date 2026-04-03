import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import Button from '../../common/Button/Button';
import './Hero.scss';

const Hero = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    return (
        <section id="hero" className="hero">
            <motion.div 
                className="hero-container container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h2 variants={itemVariants} className="hero-greeting">
                    Hello, I'm
                </motion.h2>
                <motion.h1 variants={itemVariants} className="hero-name">
                    Shahul Hameed<br/> Badhusha
                </motion.h1>
                <motion.h2 variants={itemVariants} className="hero-title">
                    Full Stack Developer | <span className="hero-typewriter">
                        <Typewriter
                            words={['Java', 'Spring Boot', 'React', 'Microservices']}
                            loop={0}
                            cursor
                            cursorStyle='_'
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={1500}
                        />
                    </span>
                </motion.h2>
                
                <motion.p variants={itemVariants} className="hero-description">
                    I build scalable backend systems and modern, high-performance web applications.
                </motion.p>

                <motion.div variants={itemVariants} className="hero-actions">
                    <Button href="#projects" variant="primary">View Projects</Button>
                    <Button href="#contact" variant="outline">Hire Me</Button>
                </motion.div>

                <motion.div variants={itemVariants} className="hero-socials">
                    <a href="https://github.com/badhusha-dev" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/badhusha2000/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <FaLinkedin />
                    </a>
                </motion.div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className={`scroll-indicator ${scrolled ? 'fade-out' : ''}`}
            >
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <div className="arrow-down"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
