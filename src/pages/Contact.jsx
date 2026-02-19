import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact = ({ theme }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        organization: '',
        location: '',
        service: '',
        otherService: '',
        message: ''
    });

    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const { t } = useLanguage();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    organization: '',
                    location: '',
                    service: '',
                    otherService: '',
                    message: ''
                });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setErrorMessage(data.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error("Submission error:", error);
            setStatus('error');
            setErrorMessage('Could not connect to the server. Please try again later.');
        }
    };

    return (
        <div className="contact-page" id="contact" style={{
            padding: '8rem 0',
            minHeight: '100vh',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.9), rgba(18,18,18,0.9)), url('https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('contact_title')}</h2>
                    <p style={{ color: theme === 'light' ? '#444' : '#ccc', fontSize: '1.2rem' }}>{t('contact_sub')}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        style={{
                            padding: '2.5rem',
                            borderRadius: '24px',
                            background: theme === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(30,30,30,0.6)',
                            backdropFilter: 'blur(10px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                        }}
                    >
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>{t('contact_get_in_touch')}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: theme === 'light' ? '#e6f0ff' : 'rgba(78, 115, 223, 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.2rem' }}>{t('contact_phone')}</h4>
                                    <p style={{ color: theme === 'light' ? '#444' : '#ccc' }}>+251 934 955 099</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: theme === 'light' ? '#e6fff5' : 'rgba(28, 200, 138, 0.15)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.2rem' }}>{t('contact_email')}</h4>
                                    <p style={{ color: theme === 'light' ? '#444' : '#ccc' }}>gedu0194@gmail.com</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: theme === 'light' ? '#fff9e6' : 'rgba(246, 194, 62, 0.15)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.2rem' }}>{t('contact_office')}</h4>
                                    <p style={{ color: theme === 'light' ? '#444' : '#ccc' }}>Addis Ababa, Ethiopia</p>
                                </div>
                            </div>
                            <a
                                href="https://t.me/GedamITsupportbot"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}
                            >
                                <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: theme === 'light' ? '#e6f0ff' : 'rgba(0, 136, 204, 0.15)', color: '#0088cc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.2rem' }}>{t('contact_telegram')}</h4>
                                    <p style={{ color: 'var(--primary)', fontWeight: 600 }}>@GedamITsupportbot</p>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        style={{
                            padding: '2.5rem',
                            borderRadius: '24px',
                            background: theme === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(30,30,30,0.6)',
                            backdropFilter: 'blur(10px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                        }}
                    >
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ textAlign: 'center', padding: '2rem 1rem' }}
                            >
                                <CheckCircle size={64} color="var(--secondary)" style={{ marginBottom: '1.5rem' }} />
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--secondary)' }}>{t('contact_success_title')}</h3>
                                <p style={{ color: '#888', lineHeight: 1.6 }}>{t('contact_success_sub')}</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="btn-primary"
                                    style={{ marginTop: '2rem', padding: '0.8rem 2rem' }}
                                >
                                    {t('contact_send_another')}
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder={t('contact_firstname')}
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                    />
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder={t('contact_lastname')}
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                    />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder={t('contact_email_placeholder')}
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        name="organization"
                                        placeholder={t('contact_org')}
                                        value={formData.organization}
                                        onChange={handleChange}
                                        style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                    />
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder={t('contact_location')}
                                        required
                                        value={formData.location}
                                        onChange={handleChange}
                                        style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                    />
                                </div>

                                <select
                                    name="service"
                                    required
                                    value={formData.service}
                                    onChange={handleChange}
                                    style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? (formData.service ? '#333' : '#888') : (formData.service ? '#fff' : '#888'), outline: 'none', cursor: 'pointer' }}
                                >
                                    <option value="" disabled>{t('contact_select_service')}</option>
                                    {t('services_list').map((srv, idx) => (
                                        <option key={idx} value={srv.title}>{srv.title}</option>
                                    ))}
                                    <option value="Other">{t('contact_other')}</option>
                                </select>

                                {formData.service === 'Other' && (
                                    <motion.input
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        type="text"
                                        name="otherService"
                                        placeholder={t('contact_other')}
                                        required
                                        value={formData.otherService}
                                        onChange={handleChange}
                                        style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', outline: 'none' }}
                                    />
                                )}
                                <textarea
                                    name="message"
                                    placeholder={t('contact_message')}
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    style={{ padding: '1rem', borderRadius: '8px', border: theme === 'light' ? '1px solid #ddd' : '1px solid #333', background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#333' : '#fff', resize: 'none', outline: 'none' }}
                                ></textarea>

                                {status === 'error' && (
                                    <div style={{ color: '#ff4d4d', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                        <AlertCircle size={16} /> {errorMessage}
                                    </div>
                                )}

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={status === 'loading'}
                                    className="btn-primary"
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', padding: '1rem', borderRadius: '8px', width: '100%', opacity: status === 'loading' ? 0.7 : 1, cursor: status === 'loading' ? 'not-allowed' : 'pointer' }}
                                >
                                    {status === 'loading' ? (
                                        <>{t('contact_sending')} <Loader2 size={20} className="animate-spin" /></>
                                    ) : (
                                        <>{t('contact_send')} <Send size={20} /></>
                                    )}
                                </motion.button>
                            </form>
                        )}
                    </motion.div>
                </div>

                {/* Map Section */}
                <div style={{ marginTop: '6rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('contact_map_title')}</h3>
                        <p style={{ color: theme === 'light' ? '#666' : '#aaa' }}>{t('contact_map_sub')}</p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        style={{
                            height: '450px',
                            width: '100%',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                            border: theme === 'light' ? '1px solid #ddd' : '1px solid #333'
                        }}
                    >
                        <iframe
                            title="Office Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126115.115255474!2d38.704262!3d9.019194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24c49!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1708300000000!5m2!1sen!2set"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
