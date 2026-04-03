import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaFileDownload } from 'react-icons/fa';
import ThemeToggle from '../../common/ThemeToggle/ThemeToggle';
import './Navbar.scss';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleLinkClick = (e, href) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
        setIsOpen(false);
    };

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <a 
                    href="#hero" 
                    className="navbar-logo"
                    onClick={(e) => handleLinkClick(e, '#hero')}
                >
                    &lt;Shahul /&gt;
                </a>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="navbar-link"
                            onClick={(e) => handleLinkClick(e, link.href)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="navbar-theme-toggle mobile-only">
                        <ThemeToggle />
                    </div>
                </div>

                <div className="navbar-actions">
                    <div className="desktop-only">
                        <ThemeToggle />
                    </div>
                    <a 
                        href="/resume.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="navbar-resume-btn desktop-only"
                    >
                        <FaFileDownload /> Resume
                    </a>
                    <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
