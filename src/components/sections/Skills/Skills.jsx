import React from 'react';
import Section from '../../common/Section/Section';
import { FaJava, FaReact, FaDocker, FaDatabase, FaGitAlt, FaJira, FaCode } from 'react-icons/fa';
import { SiSpringboot, SiRedux, SiMysql } from 'react-icons/si';
import { DiMsqlServer } from 'react-icons/di';
import { BiNetworkChart } from 'react-icons/bi';
import './Skills.scss';

const Skills = () => {
    const skills = [
        { name: 'Java', icon: <FaJava className="icon-java" /> },
        { name: 'Spring Boot', icon: <SiSpringboot className="icon-spring" /> },
        { name: 'Microservices', icon: <BiNetworkChart className="icon-micro" /> },
        { name: 'React', icon: <FaReact className="icon-react" /> },
        { name: 'Redux', icon: <SiRedux className="icon-redux" /> },
        { name: 'PrimeFaces', icon: <FaCode className="icon-prime" /> },
        { name: 'Docker', icon: <FaDocker className="icon-docker" /> },
        { name: 'MSSQL', icon: <DiMsqlServer className="icon-mssql" /> },
        { name: 'MySQL', icon: <SiMysql className="icon-mysql" /> },
        { name: 'REST APIs', icon: <FaDatabase className="icon-db" /> },
        { name: 'Git', icon: <FaGitAlt className="icon-git" /> },
        { name: 'Jira', icon: <FaJira className="icon-jira" /> },
    ];

    return (
        <Section id="skills" title="Tech Stack" className="skills-section">
            <div className="skills-grid">
                {skills.map((skill) => (
                    <div key={skill.name} className="skill-card">
                        <div className="skill-icon">{skill.icon}</div>
                        <span className="skill-name">{skill.name}</span>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Skills;
