import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';


const Footer = () => {
    const [activePolicy, setActivePolicy] = useState(null);
    const { t } = useLanguage();

    const quickLinks = [
        { label: t('nav_home'), to: '#home' },
        { label: t('nav_about'), to: '#about' },
        { label: t('nav_services'), to: '#services' },
        { label: t('nav_projects'), to: '#projects' },
        { label: t('nav_contact'), to: '#contact' },
    ];

    const serviceLinks = t('services_list').map(s => ({ label: s.title, to: '#services' }));

    const policyContent = {
        privacy: { title: t('policy_privacy_title'), content: t('policy_privacy_content') },
        terms: { title: t('policy_terms_title'), content: t('policy_terms_content') },
        cookies: { title: t('policy_cookies_title'), content: t('policy_cookies_content') },
    };

    const handleLinkClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openPolicy = (e, policy) => {
        e.preventDefault();
        setActivePolicy(policy);
    };

    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '4rem 0 2rem 0', position: 'relative' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                    <div style={{ gridColumn: 'span 1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <img src="/newscope.png" alt="NewScope Logo" style={{ height: '50px', width: 'auto' }} />
                            <h3 style={{ color: 'var(--secondary)', fontSize: '1.5rem', margin: 0 }}>NewScope IT Support</h3>
                        </div>
                        <p style={{ color: '#aaa', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                            {t('footer_desc')}
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[
                                { Icon: Facebook, url: '#' },
                                { Icon: Twitter, url: '#' },
                                { Icon: Instagram, url: '#' },
                                { Icon: Linkedin, url: 'https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3BTamdXzqtQlWfQOUPGYSCdw%3D%3D' }
                            ].map(({ Icon, url }, i) => (
                                <a
                                    key={i}
                                    href={url}
                                    target={url !== '#' ? "_blank" : undefined}
                                    rel={url !== '#' ? "noopener noreferrer" : undefined}
                                    style={{
                                        width: '36px', height: '36px', borderRadius: '50%',
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'white', textDecoration: 'none',
                                        cursor: 'pointer', transition: 'background 0.3s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                            <a
                                href="https://t.me/GedamITsupportbot"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: '36px', height: '36px', borderRadius: '50%',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', textDecoration: 'none',
                                    cursor: 'pointer', transition: 'background 0.3s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0088cc'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'white' }}>{t('footer_quick_links')}</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <a
                                        href={link.to}
                                        style={{
                                            color: '#aaa',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.color = 'var(--secondary)';
                                            e.currentTarget.style.paddingLeft = '8px';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.color = '#aaa';
                                            e.currentTarget.style.paddingLeft = '0px';
                                        }}
                                    >
                                        <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>▶</span>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'white' }}>{t('footer_services_heading')}</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {serviceLinks.map((link) => (
                                <li key={link.to}>
                                    <a
                                        href={link.to}
                                        style={{
                                            color: '#aaa',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.color = 'var(--secondary)';
                                            e.currentTarget.style.paddingLeft = '8px';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.color = '#aaa';
                                            e.currentTarget.style.paddingLeft = '0px';
                                        }}
                                    >
                                        <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>▶</span>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'white' }}>{t('footer_contact_heading')}</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#aaa' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Phone size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>+251 934 955 099</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Mail size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>gedu0194@gmail.com</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <MapPin size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>Addis Ababa, Ethiopia</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid #333',
                    marginTop: '3rem',
                    paddingTop: '2rem',
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1.5rem',
                    color: '#666',
                    fontSize: '0.9rem'
                }}>
                    <div>
                        &copy; {new Date().getFullYear()} NewScope IT Support. {t('footer_rights')}
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                        {[
                            { labelKey: 'policy_privacy_title', key: 'privacy' },
                            { labelKey: 'policy_terms_title', key: 'terms' },
                            { labelKey: 'policy_cookies_title', key: 'cookies' }
                        ].map((policy) => (
                            <a
                                key={policy.key}
                                href={`/${policy.key}`}
                                onClick={(e) => openPolicy(e, policy.key)}
                                style={{
                                    color: '#666',
                                    textDecoration: 'none',
                                    transition: 'color 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={e => e.currentTarget.style.color = 'var(--secondary)'}
                                onMouseLeave={e => e.currentTarget.style.color = '#666'}
                            >
                                {t(policy.labelKey)}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Policy Modal */}
            <AnimatePresence>
                {activePolicy && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999,
                            padding: '1.5rem'
                        }}
                    >
                        {/* Overlay */}
                        <div
                            onClick={() => setActivePolicy(null)}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundColor: 'rgba(0,0,0,0.85)',
                                backdropFilter: 'blur(5px)'
                            }}
                        />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '500px',
                                backgroundColor: '#1e1e1e',
                                color: '#f0f0f0',
                                borderRadius: '24px',
                                padding: '2.5rem',
                                zIndex: 10000,
                                textAlign: 'left',
                                border: '1px solid rgba(255,255,255,0.1)',
                                boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
                            }}
                        >
                            <button
                                onClick={() => setActivePolicy(null)}
                                style={{
                                    position: 'absolute',
                                    top: '1.2rem',
                                    right: '1.2rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: 'none',
                                    color: '#888',
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                                    e.currentTarget.style.color = 'white';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                    e.currentTarget.style.color = '#888';
                                }}
                            >
                                <X size={20} />
                            </button>

                            <h3 style={{
                                fontSize: '1.8rem',
                                marginBottom: '1.5rem',
                                color: 'var(--secondary)',
                                fontWeight: 700
                            }}>
                                {policyContent[activePolicy].title}
                            </h3>
                            <div style={{
                                fontSize: '1.05rem',
                                lineHeight: '1.8',
                                color: '#ccc',
                                marginBottom: '2rem'
                            }}>
                                {policyContent[activePolicy].content}
                            </div>
                            <button
                                onClick={() => setActivePolicy(null)}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    backgroundColor: 'var(--primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s ease'
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                {t('policy_close')}
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </footer>
    );
};

export default Footer;
