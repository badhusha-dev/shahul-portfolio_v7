import React from 'react';
import { FaLaptopCode, FaServer, FaCogs } from 'react-icons/fa';
import Section from '../../common/Section/Section';
import './Experience.scss';

const Experience = () => {
    const experiences = [
        {
            company: 'Nexroar Services Sdn Bhd',
            location: 'Malaysia',
            role: 'Java Backend Engineer – Investment & Banking Systems',
            duration: 'Nov 2024 – Present',
            summary: 'Worked on a banking-based Unit Trust investment platform handling fund management and portfolio processing.',
            achievements: [
                'Developed backend modules for fund subscription, redemption, and NAV-based portfolio calculations',
                'Ensured transactional consistency using ACID principles',
                'Built scalable service-layer logic using Spring Boot',
                'Participated in Agile development, client demos, and UAT support'
            ],
            icon: <FaServer className="role-icon" />
        },
        {
            company: 'SoftInnovation Sdn Bhd',
            location: 'Malaysia',
            role: 'Java Backend Developer – Islamic Finance & Gold Systems',
            duration: 'Nov 2023 – Nov 2024',
            summary: 'Built Shariah-compliant financial systems and gold-based POS applications used across Malaysia.',
            achievements: [
                'Implemented gold valuation, loan processing, and repayment workflows',
                'Designed secure REST APIs for financial transactions',
                'Integrated JWT-based authentication and role-based access control',
                'Optimized SQL queries and reporting for financial accuracy'
            ],
            icon: <FaLaptopCode className="role-icon" />
        },
        {
            company: 'Makinus',
            location: 'India',
            role: 'Backend Developer – POS & E-commerce Systems',
            duration: 'Aug 2021 – Oct 2023',
            summary: 'Developed POS and e-commerce backend systems with real-time inventory and order processing.',
            achievements: [
                'Built billing, inventory, tax, and multi-payment modules',
                'Developed APIs for order processing and multi-branch synchronization',
                'Integrated Shopify API for order and stock sync',
                'Improved database performance using indexing and query optimization'
            ],
            icon: <FaCogs className="role-icon" />
        }
    ];

    const renderWithHighlights = (text) => {
        const keywords = ['FinTech', 'Microservices', 'REST APIs', 'Spring Boot', 'ACID', 'Shopify API', 'Agile', 'JWT', 'SQL'];
        const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
        
        const parts = text.split(regex);
        return parts.map((part, i) => {
            const isKeyword = keywords.find(k => k.toLowerCase() === part.toLowerCase());
            return isKeyword ? <strong key={i} className="highlight">{part}</strong> : part;
        });
    };

    return (
        <Section id="experience" title="Experience" className="experience-section">
            <div className="timeline">
                {experiences.map((exp, index) => (
                    <div key={index} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <span className="timeline-period">{exp.duration}</span>
                            <h3 className="timeline-role">
                                {exp.icon} {exp.role}
                            </h3>
                            <h4 className="timeline-company">{exp.company} | {exp.location}</h4>
                            <p className="timeline-summary">{exp.summary}</p>
                            <ul className="timeline-achievements">
                                {exp.achievements.map((ach, i) => (
                                    <li key={i}>{renderWithHighlights(ach)}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Experience;
