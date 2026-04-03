import React from 'react';
import './Button.scss';

const Button = ({ children, variant = 'primary', onClick, href, download, target }) => {
    const className = `btn btn-${variant}`;

    const handleClick = (e) => {
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
        if (onClick) onClick(e);
    };

    if (href) {
        const isExternal = href.startsWith('http');
        const computedTarget = target || (isExternal ? '_blank' : undefined);
        const computedRel = computedTarget === '_blank' ? 'noopener noreferrer' : undefined;

        return (
            <a 
                href={href} 
                className={className} 
                target={computedTarget} 
                rel={computedRel} 
                download={download}
                onClick={handleClick}
            >
                {children}
            </a>
        );
    }

    return (
        <button className={className} onClick={handleClick}>
            {children}
        </button>
    );
};

export default Button;
