import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import DOMPurify from 'dompurify';
import Section from '../../common/Section/Section';
import './Contact.scss';

const Contact = () => {
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Animation on scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        
        const section = document.getElementById('contact-form-container');
        if (section) observer.observe(section);
        
        return () => observer.disconnect();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        const honeypot = formData.get('bot-field');

        // Security: Honeypot for spam bots
        if (honeypot) {
            toast.success('Message sent successfully 🚀'); // Silently reject
            form.reset();
            return;
        }

        // Validation
        if (!name.trim()) {
            toast.error('Name is required.');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim() || !emailRegex.test(email)) {
            toast.error('Please enter a valid email address.');
            return;
        }

        if (message.trim().length < 10) {
            toast.error('Message must be at least 10 characters long.');
            return;
        }

        setLoading(true);

        // Security: Sanitize inputs
        const sanitizedName = DOMPurify.sanitize(name);
        const sanitizedEmail = DOMPurify.sanitize(email);
        const sanitizedMessage = DOMPurify.sanitize(message);

        // Google Apps Script usually works best with form-data or x-www-form-urlencoded
        const postData = new FormData();
        postData.append('name', sanitizedName);
        postData.append('email', sanitizedEmail);
        postData.append('message', sanitizedMessage);

        try {
            const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxDThC0zXdaIeLMUI0x0AzjuLt64s9900HrN1JtccYhVtO58sJfOOH335iyuv7ZoeTf/exec';
            
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: postData,
            });

            if (response.ok) {
                setStatus('success');
                toast.success('Message sent successfully 🚀');
                form.reset();
                setTimeout(() => setStatus(''), 5000); // Reset status after some time
            } else {
                throw new Error('Network response was not ok.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            toast.error('Oops! Something went wrong. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Section id="contact" title="Get In Touch" className="contact-section">
            <div className={`contact-container ${isVisible ? 'visible' : ''}`}>
                <div className="contact-info">
                    <h3 className="contact-heading">Let’s work together 🚀</h3>
                    <p className="contact-text">
                        I'm currently open to new opportunities in the GCC region or Malaysia.
                        Feel free to drop me a message whether it's for a project, a job opportunity, or just saying hi!
                    </p>
                    <div className="contact-links">
                        <a href="mailto:officialbadhusha@gmail.com" className="contact-link" aria-label="Email">
                            <div className="icon-wrapper"><FaEnvelope /></div>
                            officialbadhusha@gmail.com
                        </a>
                        <a href="https://www.linkedin.com/in/badhusha2000" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="LinkedIn">
                            <div className="icon-wrapper"><FaLinkedin /></div>
                            LinkedIn Profile
                        </a>
                        <a href="https://github.com/badhusha-dev" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="GitHub">
                            <div className="icon-wrapper"><FaGithub /></div>
                            GitHub Profile
                        </a>
                    </div>
                </div>

                <div id="contact-form-container" className="contact-form-container">
                    {status === 'success' ? (
                        <div className="success-message">
                            <FaCheckCircle className="success-icon" />
                            <h4>Message Sent!</h4>
                            <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                            <button className="btn btn-primary mt-4" onClick={() => setStatus('')}>
                                Send Another
                            </button>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            {/* Honeypot field - hidden from real users */}
                            <input 
                                type="text" 
                                name="bot-field" 
                                style={{ display: 'none' }} 
                                tabIndex="-1" 
                                autoComplete="off" 
                            />
                            
                            <div className="form-group floating-label-group">
                                <input type="text" id="name" name="name" placeholder=" " required disabled={loading} />
                                <label htmlFor="name">Full Name</label>
                            </div>

                            <div className="form-group floating-label-group">
                                <input type="email" id="email" name="email" placeholder=" " required disabled={loading} />
                                <label htmlFor="email">Email Address</label>
                            </div>

                            <div className="form-group floating-label-group">
                                <textarea id="message" name="message" rows="5" placeholder=" " required disabled={loading}></textarea>
                                <label htmlFor="message">Message</label>
                            </div>

                            <button type="submit" className={`btn btn-primary submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                                {loading ? (
                                    <span className="spinner"></span>
                                ) : (
                                    <>
                                        <FaPaperPlane className="btn-icon" /> Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </Section>
    );
};

export default Contact;
