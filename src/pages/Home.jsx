import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Eye, Rocket, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const slideMetadata = [
    {
        id: 1,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/cctv.jpg)`,
            backgroundColor: "#0d1b4b",
        },
        accent: "#4e73df",
    },
    {
        id: 2,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/networking.jpg)`,
            backgroundColor: "#0a2e1f",
        },
        accent: "#1cc88a",
    },
    {
        id: 3,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/websie.jpg)`,
            backgroundColor: "#2d0a0a",
        },
        accent: "#e74a3b",
    },
    {
        id: 4,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80)`,
            backgroundColor: "#2d1500",
        },
        accent: "#fd7e14",
    },
    {
        id: 5,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/marketing.jpg)`,
            backgroundColor: "#1a0a3d",
        },
        accent: "#8b5cf6",
    },
    {
        id: 6,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/finger-print.jpg)`,
            backgroundColor: "#0a2030",
        },
        accent: "#36b9cc",
    },
    {
        id: 7,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/fire-alarm.jpg)`,
            backgroundColor: "#2d1a00",
        },
        accent: "#f6c23e",
    },
    {
        id: 8,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/editing.jpg)`,
            backgroundColor: "#1a1a2e",
        },
        accent: "#a0a0c0",
    },
    {
        id: 9,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/logo.jpg)`,
            backgroundColor: "#2d0a2d",
        },
        accent: "#e91e8c",
    },
    {
        id: 10,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1920)`,
            backgroundColor: "#1e0b3d",
        },
        accent: "#a29bfe",
    },
];

const Home = ({ theme }) => {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const { t } = useLanguage();
    const slides = useMemo(() => {
        const translatedSlides = t('slides');
        return slideMetadata.map((meta, index) => ({
            ...meta,
            ...(translatedSlides[index] || {})
        }));
    }, [t]);

    // Auto-advance every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const goTo = (index) => {
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
    };

    const prev = () => {
        setDirection(-1);
        setCurrent(prev => (prev - 1 + slides.length) % slides.length);
    };

    const next = () => {
        setDirection(1);
        setCurrent(prev => (prev + 1) % slides.length);
    };

    const slide = slides[current];

    const slideVariants = {
        enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
        center: { opacity: 1, x: 0 },
        exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
    };

    return (
        <div className="home-page" id="home">
            {/* Hero Slideshow */}
            <section style={{
                height: '90vh',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
            }}>
                {/* Animated Background */}
                <AnimatePresence custom={direction} mode="sync">
                    <motion.div
                        key={slide.id}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.7, ease: 'easeInOut' }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            ...slide.bgStyle,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            zIndex: 0,
                        }}
                    />
                </AnimatePresence>

                {/* Grid overlay */}
                <div style={{
                    position: 'absolute', inset: 0, zIndex: 1,
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }} />

                {/* Glow orb */}
                <motion.div
                    key={`orb-${slide.id}`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.12, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        position: 'absolute', zIndex: 1,
                        width: '600px', height: '600px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${slide.accent} 0%, transparent 70%)`,
                        top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        pointerEvents: 'none'
                    }}
                />

                {/* Slide Content */}
                <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                    <AnimatePresence custom={direction} mode="wait">
                        <motion.div
                            key={`content-${slide.id}`}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.6, ease: 'easeInOut' }}
                        >
                            {/* Accent bar */}
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '80px' }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                style={{
                                    height: '4px',
                                    background: slide.accent,
                                    borderRadius: '2px',
                                    margin: '0 auto 1.5rem',
                                    boxShadow: `0 0 15px ${slide.accent}`
                                }}
                            />

                            <h1 style={{
                                fontSize: 'clamp(2rem, 5vw, 4rem)',
                                fontWeight: 900,
                                marginBottom: '1.5rem',
                                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                                lineHeight: 1.2
                            }}>
                                {slide.title}
                            </h1>
                            <p style={{
                                fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                                marginBottom: '2.5rem',
                                maxWidth: '750px',
                                margin: '0 auto 2.5rem',
                                opacity: 0.85,
                                lineHeight: 1.7
                            }}>
                                {slide.subtitle}
                            </p>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <a
                                    href="#services"
                                    className="btn-primary"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.8rem',
                                        fontSize: '1.1rem',
                                        padding: '1rem 2.5rem',
                                        borderRadius: '50px',
                                        background: slide.accent,
                                        boxShadow: `0 8px 25px ${slide.accent}66`,
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--secondary)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = slide.accent}
                                >
                                    {slide.cta} <ArrowRight size={20} />
                                </a>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Prev / Next Arrows */}
                <button onClick={prev} style={{
                    position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                    zIndex: 20, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '50%', width: '50px', height: '50px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'white', backdropFilter: 'blur(4px)',
                    transition: 'background 0.3s'
                }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                    <ChevronLeft size={24} />
                </button>
                <button onClick={next} style={{
                    position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                    zIndex: 20, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '50%', width: '50px', height: '50px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'white', backdropFilter: 'blur(4px)',
                    transition: 'background 0.3s'
                }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                    <ChevronRight size={24} />
                </button>

                {/* Dot Indicators */}
                <div style={{
                    position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
                    display: 'flex', gap: '0.6rem', zIndex: 20
                }}>
                    {slides.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            style={{
                                width: i === current ? '28px' : '10px',
                                height: '10px',
                                borderRadius: '5px',
                                background: i === current ? slide.accent : 'rgba(255,255,255,0.4)',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.4s ease',
                                boxShadow: i === current ? `0 0 10px ${slide.accent}` : 'none'
                            }}
                        />
                    ))}
                </div>

                {/* Bottom fade */}
                <div style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100px',
                    background: theme === 'light'
                        ? 'linear-gradient(to top, #fff, transparent)'
                        : 'linear-gradient(to top, #121212, transparent)',
                    zIndex: 5
                }} />
            </section>

            {/* Mission, Vision, Objective Section */}
            <section className="section-padding" style={{
                position: 'relative',
                background: theme === 'light'
                    ? `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')`
                    : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Target size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>{t('home_mission_label')}</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>{t('home_mission_text')}</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--secondary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Eye size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>{t('home_vision_label')}</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>{t('home_vision_text')}</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--accent)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Rocket size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>{t('home_objectives_label')}</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>{t('home_objectives_text')}</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section-padding" style={{
                background: theme === 'light' ? '#f8f9fa' : '#161616',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('home_testimonials_title')}</h2>
                        <p style={{ color: theme === 'light' ? '#666' : '#aaa', fontSize: '1.2rem' }}>{t('home_testimonials_sub')}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {t('testimonials').map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                whileHover={{ y: -5 }}
                                style={{
                                    backgroundColor: theme === 'light' ? 'white' : '#1e1e1e',
                                    padding: '3rem 2rem',
                                    borderRadius: '24px',
                                    boxShadow: theme === 'light' ? '0 10px 40px rgba(0,0,0,0.05)' : '0 15px 50px rgba(0,0,0,0.3)',
                                    textAlign: 'center',
                                    position: 'relative'
                                }}
                            >
                                <div style={{
                                    width: '80px', height: '80px', borderRadius: '50%',
                                    margin: '-60px auto 1.5rem',
                                    border: `5px solid ${theme === 'light' ? '#f8f9fa' : '#161616'}`,
                                    overflow: 'hidden',
                                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                                }}>
                                    <img
                                        src={`https://i.pravatar.cc/150?u=${item.name.toLowerCase().replace(/\s/g, '')}`}
                                        alt={item.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ color: '#f6c23e', marginBottom: '1rem', fontSize: '1.2rem' }}>
                                    {"★".repeat(5)}
                                </div>
                                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: theme === 'light' ? '#555' : '#ccc', lineHeight: '1.8' }}>
                                    "{item.content}"
                                </p>
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.2rem' }}>{item.name}</h4>
                                <span style={{ color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 600 }}>{item.role}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brands/Partners Section */}
            <section style={{ padding: '6rem 0', backgroundColor: theme === 'light' ? 'white' : '#121212' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h3 style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '3px', color: theme === 'light' ? '#999' : '#555' }}>
                            {t('home_brands_label')}
                        </h3>
                    </div>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '4rem',
                        opacity: 0.6
                    }}>
                        {[
                            { name: 'Hikvision', color: '#EE3124' },
                            { name: 'Dahua', color: '#E4002B' },
                            { name: 'Cisco', color: '#00BCEB' },
                            { name: 'Ubiquiti', color: '#0059FF' },
                            { name: 'Dell', color: '#007DB8' },
                            { name: 'HP', color: '#0096D6' }
                        ].map((brand, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ opacity: 1, scale: 1.1, y: -5 }}
                                style={{
                                    fontSize: '1.8rem',
                                    fontWeight: 900,
                                    color: theme === 'light' ? '#ccc' : '#333',
                                    cursor: 'default',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <span style={{
                                    color: brand.color,
                                    filter: theme === 'light' ? 'none' : 'brightness(1.2)',
                                    letterSpacing: '1px'
                                }}>
                                    {brand.name}
                                </span>
                                <div style={{
                                    width: '0%',
                                    height: '3px',
                                    backgroundColor: brand.color,
                                    transition: 'width 0.3s ease'
                                }} className="brand-underline" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
