import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, Award, ShieldCheck, Heart, Search, PenTool, CheckCircle, Linkedin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const teamMetadata = [
    {
        name: 'Gedam Mekuria',
        avatar: 'https://i.pravatar.cc/300?u=gedam',
        accent: '#4e73df',
        linkedin: 'https://linkedin.com',
        telegram: 'https://t.me/GedamITsupportbot',
    },
    {
        name: 'Yohannes Tadesse',
        avatar: 'https://i.pravatar.cc/300?u=yohannes',
        accent: '#1cc88a',
        linkedin: 'https://linkedin.com',
        telegram: 'https://t.me',
    },
    {
        name: 'Selam Bekele',
        avatar: 'https://i.pravatar.cc/300?u=selam',
        accent: '#e91e8c',
        linkedin: 'https://linkedin.com',
        telegram: 'https://t.me',
    },
    {
        name: 'Biruk Alemu',
        avatar: 'https://i.pravatar.cc/300?u=biruk',
        accent: '#fd7e14',
        linkedin: 'https://linkedin.com',
        telegram: 'https://t.me',
    },
];

const About = ({ theme }) => {
    const { t } = useLanguage();

    const teamMembers = useMemo(() => {
        const translatedMembers = t('team_members');
        return teamMetadata.map((meta, index) => ({
            ...meta,
            ...(translatedMembers[index] || {})
        }));
    }, [t]);

    return (
        <div className="about-page" id="about" style={{
            padding: '8rem 0',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.88), rgba(18,18,18,0.88)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            minHeight: '100vh',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                {/* Intro */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            padding: '2.5rem',
                            borderRadius: '24px',
                            background: theme === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(30,30,30,0.6)',
                            backdropFilter: 'blur(10px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                        }}
                    >
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>{t('about_title')}</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: theme === 'light' ? '#444' : '#ccc' }}>
                            {t('about_p1')}
                        </p>
                        <p style={{ fontSize: '1.1rem', color: theme === 'light' ? '#444' : '#ccc' }}>
                            {t('about_p2')}
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            height: '450px',
                            background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.8rem',
                            fontWeight: 800,
                            textAlign: 'center',
                            padding: '3rem',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                            transition: 'box-shadow 0.3s ease'
                        }}
                    >
                        <span style={{ position: 'relative', zIndex: 1, textShadow: '0 4px 15px rgba(0,0,0,0.6)' }}>
                            {t('about_hero_tagline')}
                        </span>
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'linear-gradient(45deg, rgba(0, 74, 173, 0.2), transparent)',
                            pointerEvents: 'none'
                        }} />
                    </motion.div>
                </div>

                {/* Stats/Features */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    {[
                        { icon: <Users size={32} />, labelKey: 'about_stats_team', value: '15+' },
                        { icon: <Award size={32} />, labelKey: 'about_stats_years', value: '8+' },
                        { icon: <ShieldCheck size={32} />, labelKey: 'about_stats_rate', value: '100%' },
                        { icon: <Heart size={32} />, labelKey: 'about_stats_clients', value: '500+' },
                    ].map((stat, i) => (
                        <div key={i} style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: theme === 'light' ? 'rgba(248,249,250,0.7)' : 'rgba(30,30,30,0.7)',
                            backdropFilter: 'blur(8px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '16px'
                        }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>{stat.value}</h3>
                            <p style={{ color: theme === 'light' ? '#666' : '#aaa', fontWeight: 600 }}>{t(stat.labelKey)}</p>
                        </div>
                    ))}
                </div>

                {/* Our Process Section */}
                <div style={{ marginTop: '8rem', marginBottom: '4rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('about_how_title')}</h2>
                        <p style={{ color: theme === 'light' ? '#444' : '#ccc', fontSize: '1.2rem' }}>{t('about_how_sub')}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', position: 'relative' }}>
                        {[
                            { step: '01', titleKey: 'about_step1_title', descKey: 'about_step1_desc', icon: <Search size={40} /> },
                            { step: '02', titleKey: 'about_step2_title', descKey: 'about_step2_desc', icon: <PenTool size={40} /> },
                            { step: '03', titleKey: 'about_step3_title', descKey: 'about_step3_desc', icon: <CheckCircle size={40} /> }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                style={{
                                    padding: '3rem 2rem',
                                    background: theme === 'light' ? 'rgba(255,255,255,0.7)' : 'rgba(30,30,30,0.7)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '24px',
                                    border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                    textAlign: 'center',
                                    position: 'relative',
                                    zIndex: 1
                                }}
                            >
                                <div style={{
                                    position: 'absolute', top: '1rem', right: '2rem',
                                    fontSize: '5rem', fontWeight: 900,
                                    color: theme === 'light' ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                                    lineHeight: 1, zIndex: -1
                                }}>{item.step}</div>
                                <div style={{ color: 'var(--secondary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{t(item.titleKey)}</h3>
                                <p style={{ color: theme === 'light' ? '#555' : '#aaa', lineHeight: '1.7' }}>{t(item.descKey)}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ──────────── Team Showcase ──────────── */}
                <div style={{ marginTop: '8rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '80px' }}
                            transition={{ duration: 0.5 }}
                            style={{
                                height: '4px', background: 'var(--primary)', borderRadius: '2px',
                                margin: '0 auto 1.5rem',
                                boxShadow: '0 0 15px var(--primary)'
                            }}
                        />
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('about_team_title')}</h2>
                        <p style={{ color: theme === 'light' ? '#555' : '#aaa', fontSize: '1.2rem' }}>{t('about_team_sub')}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2.5rem' }}>
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.15 }}
                                whileHover={{ y: -8 }}
                                style={{
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    background: theme === 'light' ? 'rgba(255,255,255,0.75)' : 'rgba(30,30,30,0.75)',
                                    backdropFilter: 'blur(12px)',
                                    border: `1px solid ${member.accent}33`,
                                    boxShadow: theme === 'light'
                                        ? `0 10px 40px rgba(0,0,0,0.07)`
                                        : `0 10px 40px rgba(0,0,0,0.35)`,
                                    transition: 'all 0.4s ease',
                                    position: 'relative',
                                    cursor: 'default'
                                }}
                            >
                                {/* Top accent bar */}
                                <div style={{ height: '4px', background: member.accent }} />

                                {/* Avatar */}
                                <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
                                    <img
                                        src={member.avatar}
                                        alt={member.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                    {/* Gradient overlay on image */}
                                    <div style={{
                                        position: 'absolute', bottom: 0, left: 0, right: 0, height: '60px',
                                        background: theme === 'light'
                                            ? 'linear-gradient(to top, rgba(255,255,255,0.9), transparent)'
                                            : 'linear-gradient(to top, rgba(30,30,30,0.9), transparent)'
                                    }} />
                                </div>

                                {/* Content */}
                                <div style={{ padding: '1.5rem 2rem 2rem' }}>
                                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.3rem', color: theme === 'light' ? '#1a1a1a' : '#f0f0f0' }}>
                                        {member.name}
                                    </h3>
                                    <span style={{
                                        display: 'inline-block', marginBottom: '1rem',
                                        background: `${member.accent}22`, color: member.accent,
                                        padding: '0.2rem 0.8rem', borderRadius: '20px',
                                        fontSize: '0.8rem', fontWeight: 700
                                    }}>
                                        {member.role}
                                    </span>
                                    <p style={{
                                        fontSize: '0.95rem', lineHeight: '1.7',
                                        color: theme === 'light' ? '#555' : '#bbb',
                                        marginBottom: '1.5rem'
                                    }}>
                                        {member.bio}
                                    </p>

                                    {/* Social links */}
                                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                width: '36px', height: '36px', borderRadius: '50%',
                                                background: `${member.accent}22`, color: member.accent,
                                                transition: 'all 0.3s ease', textDecoration: 'none'
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = member.accent; e.currentTarget.style.color = 'white'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = `${member.accent}22`; e.currentTarget.style.color = member.accent; }}
                                        >
                                            <Linkedin size={16} />
                                        </a>
                                        <a
                                            href={member.telegram}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                width: '36px', height: '36px', borderRadius: '50%',
                                                background: `${member.accent}22`, color: member.accent,
                                                transition: 'all 0.3s ease', textDecoration: 'none'
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = member.accent; e.currentTarget.style.color = 'white'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = `${member.accent}22`; e.currentTarget.style.color = member.accent; }}
                                        >
                                            <Send size={16} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
