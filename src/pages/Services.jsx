import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Camera, Network, Clock, ShieldAlert, Globe, Video, Palette, Megaphone, Zap, X, ChevronDown, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const serviceMetadata = [
    {
        id: 1,
        icon: <Camera size={44} strokeWidth={3} />,
        color: "#4e73df",
        gradient: "linear-gradient(135deg, #0d1b4b 0%, #1a2d7a 50%, #0f3460 100%)",
        accent: "#4e73df",
        bgImg: "/cctv.jpg"
    },
    {
        id: 2,
        icon: <Network size={44} strokeWidth={3} />,
        color: "#1cc88a",
        gradient: "linear-gradient(135deg, #0a2e1f 0%, #0d4a32 50%, #065f46 100%)",
        accent: "#1cc88a",
        bgImg: "/networking.jpg"
    },
    {
        id: 3,
        icon: <Clock size={44} strokeWidth={3} />,
        color: "#36b9cc",
        gradient: "linear-gradient(135deg, #0a2030 0%, #0e3a4f 50%, #0c4a6e 100%)",
        accent: "#36b9cc",
        bgImg: "/finger-print.jpg"
    },
    {
        id: 4,
        icon: <ShieldAlert size={44} strokeWidth={3} />,
        color: "#f6c23e",
        gradient: "linear-gradient(135deg, #2d1a00 0%, #4a2e00 50%, #7c3a00 100%)",
        accent: "#f6c23e",
        bgImg: "/fire-alarm.jpg"
    },
    {
        id: 5,
        icon: <Globe size={44} strokeWidth={3} />,
        color: "#e74a3b",
        gradient: "linear-gradient(135deg, #2d0a2a 0%, #4a1010 50%, #7f1d1d 100%)",
        accent: "#e74a3b",
        bgImg: "/websie.jpg"
    },
    {
        id: 6,
        icon: <Video size={44} strokeWidth={3} />,
        color: "#858796",
        gradient: "linear-gradient(135deg, #1a1a2e 0%, #2d2d4a 50%, #16213e 100%)",
        accent: "#a0a0c0",
        bgImg: "/editing.jpg"
    },
    {
        id: 7,
        icon: <Palette size={44} strokeWidth={3} />,
        color: "#e91e8c",
        gradient: "linear-gradient(135deg, #2d0a2d 0%, #4a1060 50%, #6b21a8 100%)",
        accent: "#e91e8c",
        bgImg: "/logo.jpg"
    },
    {
        id: 8,
        icon: <Megaphone size={44} strokeWidth={3} />,
        color: "#6610f2",
        gradient: "linear-gradient(135deg, #1a0a3d 0%, #2d1060 50%, #4c1d95 100%)",
        accent: "#8b5cf6",
        bgImg: "/marketing.jpg"
    },
    {
        id: 9,
        icon: <Zap size={44} strokeWidth={3} />,
        color: "#fd7e14",
        gradient: "linear-gradient(135deg, #2d1500 0%, #4a2800 50%, #7c3a00 100%)",
        accent: "#fd7e14",
        bgImg: "/installation.jpg"
    },
    {
        id: 10,
        icon: <Cpu size={44} strokeWidth={3} />,
        color: "#6c5ce7",
        gradient: "linear-gradient(135deg, #1e0b3d 0%, #2d1060 50%, #4c1d95 100%)",
        accent: "#a29bfe",
        bgImg: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    }
];

const Services = ({ theme }) => {
    const [selectedService, setSelectedService] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';
    const { t } = useLanguage();
    const services = React.useMemo(() => {
        const translatedServices = t('services_list');
        return serviceMetadata.map((meta, index) => ({
            ...meta,
            ...(translatedServices[index] || {})
        }));
    }, [t]);

    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(query) ||
        service.shortDesc.toLowerCase().includes(query) ||
        service.longDesc.toLowerCase().includes(query)
    );

    const clearSearch = () => {
        setSearchParams({});
    };

    return (
        <div className="services-page" id="services" style={{
            padding: '8rem 0',
            minHeight: '100vh',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                        {query ? `${t('services_search_prefix')} "${query}"` : t('services_title')}
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: theme === 'light' ? '#666' : '#aaa', maxWidth: '700px', margin: '0 auto' }}>
                        {query
                            ? `${t('services_found').replace('service(s)', `${filteredServices.length} service${filteredServices.length === 1 ? '' : 's'}`)}`
                            : t('services_sub')
                        }
                    </p>
                    {query && (
                        <button
                            onClick={clearSearch}
                            style={{
                                marginTop: '1rem',
                                color: 'var(--primary)',
                                background: 'none',
                                border: '1px solid var(--primary)',
                                padding: '0.5rem 1.5rem',
                                borderRadius: '20px',
                                fontWeight: 600
                            }}
                        >
                            {t('services_clear_search')}
                        </button>
                    )}
                </div>

                {filteredServices.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {filteredServices.map((service) => (
                            <motion.div
                                layoutId={`card-${service.id}`}
                                key={service.id}
                                variants={{
                                    hover: { y: -10, boxShadow: `0 20px 40px ${service.accent}44` }
                                }}
                                whileHover="hover"
                                className="service-card"
                                style={{
                                    position: 'relative',
                                    height: 'auto',
                                    minHeight: '400px',
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    backgroundColor: theme === 'light' ? '#ffffff' : '#1e1e1e',
                                    border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                    boxShadow: theme === 'light' ? '0 10px 30px rgba(0,0,0,0.05)' : '0 10px 30px rgba(0,0,0,0.2)',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                                onClick={() => setSelectedService(service)}
                            >
                                {/* Top Image/Icon Area */}
                                <motion.div
                                    style={{
                                        width: '100%',
                                        height: '180px',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '1rem',
                                        backgroundColor: '#1a1a1a' // Dark base
                                    }}
                                >
                                    {/* Red Flare Overlay (appears on hover) */}
                                    <motion.div
                                        variants={{
                                            hover: { opacity: 0.6 }
                                        }}
                                        initial={{ opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            backgroundColor: '#e74a3b',
                                            zIndex: 1
                                        }}
                                    />

                                    {/* Animated Background Image */}
                                    <motion.div
                                        variants={{
                                            hover: { scale: 1.15, opacity: 0.1 }
                                        }}
                                        initial={{ scale: 1, opacity: 0.7 }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            background: service.bgImg
                                                ? `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${service.bgImg}) center/cover no-repeat`
                                                : service.gradient,
                                            zIndex: 2
                                        }}
                                    />

                                    <motion.div
                                        variants={{
                                            hover: { scale: 1.25, opacity: 1, y: -5 }
                                        }}
                                        initial={{ scale: 1, opacity: 0.9 }}
                                        transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            borderRadius: '50%',
                                            backgroundColor: 'rgba(255,255,255,0.25)',
                                            backdropFilter: 'blur(15px)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: '1px solid rgba(255,255,255,0.5)',
                                            color: '#ffffff',
                                            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
                                            zIndex: 3,
                                            cursor: 'pointer'
                                        }}
                                        className="service-icon-container"
                                    >
                                        {service.icon}
                                    </motion.div>

                                    {/* Wave/Curve separator */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '-1px',
                                        left: 0,
                                        width: '100%',
                                        height: '40px',
                                        backgroundColor: theme === 'light' ? '#ffffff' : '#1e1e1e',
                                        clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 100%)'
                                    }} />
                                </motion.div>

                                {/* Content Area */}
                                <div style={{
                                    padding: '0 2rem 2.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%',
                                    justifyContent: 'space-between'
                                }}>
                                    <div>
                                        <h3 style={{
                                            fontSize: '1.4rem',
                                            marginBottom: '1rem',
                                            fontWeight: 800,
                                            color: theme === 'light' ? '#1a1a1a' : '#ffffff'
                                        }}>
                                            {service.title}
                                        </h3>
                                        <p style={{
                                            fontSize: '0.95rem',
                                            lineHeight: '1.6',
                                            color: theme === 'light' ? '#555' : '#aaa',
                                            marginBottom: '2rem'
                                        }}>
                                            {service.shortDesc}
                                        </p>
                                    </div>

                                    <motion.button
                                        className="view-more"
                                        whileHover={{
                                            backgroundColor: service.accent,
                                            color: '#fff',
                                            scale: 1.05,
                                            boxShadow: `0 10px 20px ${service.accent}44`
                                        }}
                                        style={{
                                            backgroundColor: `${service.accent}15`,
                                            color: service.accent,
                                            padding: '0.7rem 1.8rem',
                                            borderRadius: '30px',
                                            fontSize: '0.9rem',
                                            fontWeight: 700,
                                            border: `1px solid ${service.accent}44`,
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer',
                                            alignSelf: 'center'
                                        }}
                                    >
                                        {t('services_view_more')}
                                    </motion.button>
                                </div>

                                {/* Bottom accent line */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '4px',
                                    background: service.accent
                                }} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                        <h3>{t('services_no_results')}</h3>
                        <p style={{ color: '#888', marginBottom: '2rem' }}>{t('services_no_results_sub')}</p>
                        <button className="btn-primary" onClick={clearSearch}>{t('services_show_all')}</button>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedService && (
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
                            zIndex: 3000,
                            padding: '1rem'
                        }}
                    >
                        {/* Overlay */}
                        <div
                            onClick={() => setSelectedService(null)}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundColor: 'rgba(0,0,0,0.8)',
                            }}
                        />

                        {/* Modal Content */}
                        <motion.div
                            layoutId={`card-${selectedService.id}`}
                            style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '600px',
                                backgroundColor: theme === 'light' ? 'white' : '#1e1e1e',
                                color: theme === 'light' ? 'inherit' : '#f0f0f0',
                                borderRadius: '24px',
                                padding: '3rem',
                                zIndex: 3100,
                                textAlign: 'center',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                            }}
                        >
                            <button
                                onClick={() => setSelectedService(null)}
                                style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    background: 'none',
                                    color: theme === 'light' ? '#999' : '#666',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={32} />
                            </button>
                            <div style={{ color: selectedService.color, marginBottom: '2rem' }}>{selectedService.icon}</div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{selectedService.title}</h2>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: theme === 'light' ? '#555' : '#ccc', marginBottom: '2rem' }}>
                                {selectedService.longDesc}
                            </p>
                            <button
                                onClick={() => setSelectedService(null)}
                                className="btn-primary"
                                style={{ padding: '0.8rem 2.5rem', borderRadius: '30px' }}
                            >
                                {t('services_close')}
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <section id="faq" className="section-padding" style={{
                background: theme === 'light' ? 'white' : '#121212',
                borderTop: theme === 'light' ? '1px solid #eee' : '1px solid #222'
            }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('faq_title')}</h2>
                        <p style={{ color: theme === 'light' ? '#666' : '#aaa', fontSize: '1.2rem' }}>{t('faq_sub')}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {t('faq_items').map((faq, i) => (
                            <FAQItem key={i} faq={faq} theme={theme} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};


// Sub-component for FAQ Items to handle local state
const FAQItem = ({ faq, theme }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div style={{
            backgroundColor: theme === 'light' ? '#f8f9fa' : '#1e1e1e',
            borderRadius: '16px',
            overflow: 'hidden',
            border: theme === 'light' ? '1px solid #eee' : '1px solid #333',
            transition: 'all 0.3s ease'
        }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '1.5rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    textAlign: 'left',
                    color: 'inherit'
                }}
            >
                <span style={{ fontSize: '1.15rem', fontWeight: 600 }}>{faq.q}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                    <ChevronDown size={24} color="var(--primary)" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div style={{
                            padding: '0 2rem 1.5rem 2rem',
                            color: theme === 'light' ? '#555' : '#ccc',
                            fontSize: '1.05rem',
                            lineHeight: '1.6'
                        }}>
                            {faq.a}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Services;
