import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Menu, X, Sun, Moon, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Navbar = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const { lang, toggleLang, t } = useLanguage();

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Smooth scroll to section with navbar offset
    const scrollToSection = useCallback((e, sectionId) => {
        e.preventDefault();
        e.stopPropagation();

        // Close mobile menu first
        setIsOpen(false);
        setShowSearch(false);

        // Small delay to let menu close animation start, then scroll
        setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 70;
                const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: sectionTop,
                    behavior: 'smooth'
                });
            }
        }, 100);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setSearchParams({ q: searchQuery.trim() });
            setShowSearch(false);
            setSearchQuery('');
            setIsOpen(false);
            setTimeout(() => {
                const servicesSection = document.getElementById('services');
                if (servicesSection) {
                    const navbar = document.querySelector('.navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 70;
                    const sectionTop = servicesSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    window.scrollTo({ top: sectionTop, behavior: 'smooth' });
                }
            }, 100);
        }
    };

    const navLinks = [
        { key: 'nav_home', sectionId: 'home' },
        { key: 'nav_about', sectionId: 'about' },
        { key: 'nav_services', sectionId: 'services' },
        { key: 'nav_projects', sectionId: 'projects' },
        { key: 'nav_faq', sectionId: 'faq' },
        { key: 'nav_contact', sectionId: 'contact' },
    ];

    return (
        <nav className="navbar" style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(26, 26, 26, 0.95)',
            backdropFilter: 'blur(10px)',
            boxShadow: theme === 'light' ? '0 2px 10px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.5)',
            padding: '1rem 0',
            transition: 'background-color 0.3s ease, color 0.3s ease'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a
                    href="#home"
                    onClick={(e) => scrollToSection(e, 'home')}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)', textDecoration: 'none' }}
                >
                    <img src="/newscope.png" alt="NewScope Logo" style={{ height: '40px', width: 'auto' }} />
                    <span>NewScope</span>
                </a>

                {/* Desktop Nav */}
                <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.key}
                            href={`#${link.sectionId}`}
                            onClick={(e) => scrollToSection(e, link.sectionId)}
                            style={{
                                fontWeight: 600,
                                color: 'inherit',
                                textDecoration: 'none',
                                borderBottom: '2px solid transparent',
                                paddingBottom: '2px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--secondary)'}
                            onMouseLeave={e => e.currentTarget.style.color = 'inherit'}
                        >
                            {t(link.key)}
                        </a>
                    ))}

                    {/* Search & Theme Toggles */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <AnimatePresence>
                                {showSearch && (
                                    <motion.form
                                        onSubmit={handleSearch}
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: '200px', opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        style={{ overflow: 'hidden', marginRight: '0.5rem' }}
                                    >
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search services..."
                                            autoFocus
                                            style={{
                                                padding: '0.5rem 1rem',
                                                borderRadius: '20px',
                                                border: '1px solid var(--secondary)',
                                                background: theme === 'light' ? '#fff' : '#222',
                                                color: 'inherit',
                                                width: '100%',
                                                outline: 'none'
                                            }}
                                        />
                                    </motion.form>
                                )}
                            </AnimatePresence>
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                style={{
                                    background: 'none',
                                    color: 'var(--text)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    backgroundColor: 'rgba(128,128,128,0.1)',
                                    transition: 'all 0.3s ease',
                                    border: 'none'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                            >
                                {showSearch ? <X size={20} /> : <Search size={20} />}
                            </button>
                        </div>

                        {/* Language Toggle */}
                        <button
                            onClick={toggleLang}
                            title={lang === 'en' ? 'Switch to Amharic' : 'Switch to English'}
                            style={{
                                background: 'var(--primary)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '20px',
                                padding: '0.35rem 0.85rem',
                                fontWeight: 700,
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                letterSpacing: '0.5px',
                                transition: 'all 0.3s ease',
                                minWidth: '52px'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--secondary)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--primary)'}
                        >
                            {lang === 'en' ? 'አማ' : 'EN'}
                        </button>

                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                color: 'var(--text)',
                                display: 'flex',
                                alignItems: 'center',
                                cursor: 'pointer',
                                padding: '0.5rem',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(128,128,128,0.1)',
                                transition: 'all 0.3s ease',
                                border: 'none'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Icons */}
                <div className="mobile-icons-group" style={{ display: 'none', alignItems: 'center', gap: '0.8rem' }}>
                    <button
                        onClick={() => { setShowSearch(!showSearch); if (isOpen) setIsOpen(false); }}
                        className="mobile-search-toggle"
                        style={{
                            background: 'none',
                            color: 'var(--text)',
                            cursor: 'pointer',
                            padding: '0.4rem',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(128,128,128,0.1)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <Search size={20} />
                    </button>
                    <button
                        onClick={toggleTheme}
                        className="mobile-theme-toggle"
                        style={{
                            background: 'none',
                            color: 'var(--text)',
                            cursor: 'pointer',
                            padding: '0.4rem',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(128,128,128,0.1)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <button
                        className="mobile-toggle"
                        onClick={() => { setIsOpen(!isOpen); if (showSearch) setShowSearch(false); }}
                        style={{
                            cursor: 'pointer',
                            color: 'var(--text)',
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0.2rem'
                        }}
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav Overlay Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-nav-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        style={{
                            display: 'none',
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.4)',
                            zIndex: -1
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Nav Drawer */}
            <AnimatePresence>
                {(isOpen || showSearch) && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="mobile-nav-drawer"
                        style={{
                            overflow: 'hidden',
                            backgroundColor: theme === 'light' ? 'white' : '#1a1a1a',
                            borderTop: `1px solid ${theme === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                        }}
                    >
                        {showSearch && (
                            <form onSubmit={handleSearch} style={{ padding: '1rem 2rem' }}>
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search services..."
                                        autoFocus
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem 1.2rem',
                                            borderRadius: '30px',
                                            border: '1px solid var(--secondary)',
                                            background: theme === 'light' ? '#f0f0f0' : '#222',
                                            color: 'inherit',
                                            outline: 'none',
                                            fontSize: '16px' /* Prevents iOS zoom on focus */
                                        }}
                                    />
                                    <button type="submit" style={{ position: 'absolute', right: '1rem', background: 'none', border: 'none', color: 'var(--secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </form>
                        )}
                        {isOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', padding: '1rem 2rem', gap: '0.2rem' }}>
                                {navLinks.map((link) => (
                                    <a
                                        key={link.key}
                                        href={`#${link.sectionId}`}
                                        onClick={(e) => scrollToSection(e, link.sectionId)}
                                        style={{
                                            fontWeight: 600,
                                            color: 'inherit',
                                            textDecoration: 'none',
                                            padding: '0.75rem 0.5rem',
                                            borderRadius: '8px',
                                            transition: 'background-color 0.2s ease',
                                            fontSize: '1.05rem'
                                        }}
                                    >
                                        {t(link.key)}
                                    </a>
                                ))}
                                <div style={{ borderTop: `1px solid ${theme === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`, margin: '0.5rem 0', paddingTop: '0.75rem' }}>
                                    <button
                                        onClick={() => { toggleLang(); setIsOpen(false); }}
                                        style={{
                                            background: 'var(--primary)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '20px',
                                            padding: '0.5rem 1.2rem',
                                            fontWeight: 700,
                                            fontSize: '0.9rem',
                                            cursor: 'pointer',
                                            alignSelf: 'flex-start'
                                        }}
                                    >
                                        {lang === 'en' ? '🇪🇹 አማርኛ' : '🇬🇧 English'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .mobile-nav-drawer { display: none; }
                .mobile-nav-backdrop { display: none; }
                @media (max-width: 768px) {
                    .desktop-nav { display: none !important; }
                    .mobile-icons-group { display: flex !important; }
                    .mobile-nav-drawer { display: block; }
                    .mobile-nav-backdrop { display: block !important; }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
