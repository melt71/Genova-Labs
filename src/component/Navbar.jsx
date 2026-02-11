import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const menuLinksRef = useRef([]);

    useEffect(() => {
        const menu = menuRef.current;
        const links = menuLinksRef.current;

        if (window.innerWidth <= 768) {
            if (isMenuOpen) {
                // Opening animation
                gsap.set(menu, { display: 'flex' });
                gsap.fromTo(menu,
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }
                );
                gsap.fromTo(links,
                    { opacity: 0, y: -15 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        stagger: 0.08,
                        ease: 'power3.out'
                    }
                );
            } else {
                // Closing animation
                gsap.to(links, {
                    opacity: 0,
                    y: -10,
                    duration: 0.2,
                    stagger: 0.04,
                    ease: 'power2.in'
                });
                gsap.to(menu, {
                    opacity: 0,
                    y: -15,
                    duration: 0.25,
                    ease: 'power2.in',
                    onComplete: () => gsap.set(menu, { display: 'none' })
                });
            }
        }
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <a href="#" className="nav-logo">Genova Labs</a>

                <div ref={menuRef} className="nav-links">
                    <a
                        ref={el => menuLinksRef.current[0] = el}
                        href="#about"
                        onClick={handleLinkClick}
                    >
                        About
                    </a>
                    <a
                        ref={el => menuLinksRef.current[1] = el}
                        href="#work"
                        onClick={handleLinkClick}
                    >
                        Work
                    </a>
                    <a
                        ref={el => menuLinksRef.current[2] = el}
                        href="#skills"
                        onClick={handleLinkClick}
                    >
                        Project
                    </a>
                    <a
                        ref={el => menuLinksRef.current[3] = el}
                        href="#contact"
                        onClick={handleLinkClick}
                    >
                        Contact
                    </a>
                </div>

                <div className="nav-actions">
                    <button
                        className="mobile-menu-btn"
                        onClick={toggleMenu}
                        aria-label="Menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
