import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Footer.scss';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-socials">
                    <a href="#" aria-label="GitHub"><FaGithub /></a>
                    <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="#" aria-label="Email"><FaEnvelope /></a>
                </div>
                <p className="footer-text">
                    &copy; {new Date().getFullYear()} Shahul Hameed Badhusha. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
