import React from 'react';
import { FaGithub } from 'react-icons/fa';
import Section from '../../common/Section/Section';
import Button from '../../common/Button/Button';
import './FeaturedProjects.scss';

const FeaturedProjects = () => {
    const featuredProjects = [
        {
            title: 'ShopifyGenie',
            description: 'Shopify automation platform for order sync, inventory management, and analytics.',
            tech: ['Spring Boot', 'Shopify API', 'MySQL', 'REST API'],
            link: 'https://github.com/badhusha-dev/ShopifyGenie'
        },
        {
            title: 'Zenvy',
            description: 'Scalable lifestyle platform with clean architecture using Spring Boot and React.',
            tech: ['Spring Boot', 'React', 'REST API'],
            link: 'https://github.com/badhusha-dev/Zenvy'
        },
        {
            title: 'RizqWise',
            description: 'Shariah-compliant fintech platform for halal investments and portfolio tracking.',
            tech: ['Spring Boot', 'Microservices', 'JWT', 'MySQL'],
            link: 'https://github.com/badhusha-dev/RizqWise'
        },
        {
            title: 'AurumReserve',
            description: 'Gold investment and asset management platform with secure financial workflows.',
            tech: ['Spring Boot', 'Microservices', 'SQL'],
            link: 'https://github.com/badhusha-dev/AurumReserve'
        },
        {
            title: 'e-com-analyze',
            description: 'E-commerce analytics engine for sales insights and reporting optimization.',
            tech: ['Java', 'Spring Boot', 'SQL'],
            link: 'https://github.com/badhusha-dev/e-com-analyze'
        }
    ];

    return (
        <Section id="featured-projects" title="Featured Projects" className="featured-projects-section">
            <p className="featured-subtitle">A selection of my recent backend and fintech projects</p>
            <div className="featured-grid">
                {featuredProjects.map((project, index) => (
                    <article key={index} className="featured-card project-card">
                        <div className="featured-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="featured-description">{project.description}</p>
                            <div className="featured-tech-stack">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-badge">{tech}</span>
                                ))}
                            </div>
                        </div>
                        <div className="featured-actions">
                            <Button href={project.link} variant="outline">
                                <FaGithub size={16} style={{ marginRight: '8px' }} />
                                View Project
                            </Button>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
};

export default FeaturedProjects;
