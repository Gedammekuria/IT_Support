import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const projectMetadata = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
        icon: "🌐",
        accent: "#00d4ff"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800",
        icon: "📷",
        accent: "#a855f7"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
        icon: "⚡",
        accent: "#f59e0b"
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
        icon: "💻",
        accent: "#3b82f6"
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
        icon: "🎨",
        accent: "#ec4899"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
        icon: "🎬",
        accent: "#22c55e"
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        icon: "🧠",
        accent: "#6c5ce7"
    },
];

const Projects = ({ theme }) => {
    const [selectedProject, setSelectedProject] = React.useState(null);
    const { t } = useLanguage();

    const projects = useMemo(() => {
        const translatedProjects = t('projects_list');
        return projectMetadata.map((meta, index) => ({
            ...meta,
            ...(translatedProjects[index] || {})
        }));
    }, [t]);

    return (
        <div className="projects-page" id="projects" style={{
            padding: '8rem 0',
            minHeight: '100vh',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>{t('projects_title')}</h2>
                    <p style={{ color: theme === 'light' ? '#444' : '#ccc', fontSize: '1.2rem' }}>{t('projects_sub')}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            layoutId={`project-${project.id}`}
                            onClick={() => setSelectedProject(project)}
                            whileHover={{ y: -10, scale: 1.02 }}
                            style={{
                                background: theme === 'light' ? '#ffffff' : '#1e1e1e',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                boxShadow: theme === 'light' ? '0 10px 30px rgba(0,0,0,0.05)' : '0 15px 40px rgba(0,0,0,0.3)',
                                transition: 'all 0.4s ease',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                        >
                            {/* Image Banner with Overlay */}
                            <div style={{
                                height: '200px',
                                background: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(${project.image}) center/cover no-repeat`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {/* Icon */}
                                <div style={{
                                    fontSize: '3.5rem',
                                    filter: 'drop-shadow(0 4px 15px rgba(0,0,0,0.4))',
                                    zIndex: 1,
                                    lineHeight: 1
                                }}>
                                    {project.icon}
                                </div>
                                {/* Category Badge */}
                                <span style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    backgroundColor: project.accent,
                                    color: 'white',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '8px',
                                    fontSize: '0.7rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    zIndex: 2,
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                }}>
                                    {project.category}
                                </span>
                            </div>

                            <div style={{ padding: '1.5rem 2rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: theme === 'light' ? '#1a1a1a' : '#f0f0f0', marginBottom: '0.5rem' }}>{project.title}</h3>
                                <p style={{ fontSize: '0.95rem', color: theme === 'light' ? '#666' : '#aaa', marginBottom: '1.2rem', lineHeight: '1.5' }}>
                                    {project.description}
                                </p>
                                <div style={{ width: '40px', height: '3px', backgroundColor: project.accent, margin: '0 auto' }} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Deep-Dive Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', inset: 0, zIndex: 10000,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: '2rem', backdropFilter: 'blur(10px)',
                            backgroundColor: 'rgba(0,0,0,0.7)'
                        }}
                    >
                        <motion.div
                            layoutId={`project-${selectedProject.id}`}
                            style={{
                                width: '100%', maxWidth: '900px', maxHeight: '90vh',
                                backgroundColor: theme === 'light' ? 'white' : '#1e1e1e',
                                borderRadius: '32px', overflow: 'hidden',
                                position: 'relative', boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                                display: 'flex', flexDirection: 'column'
                            }}
                        >
                            {/* Modal Close */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                style={{
                                    position: 'absolute', top: '1.5rem', right: '1.5rem',
                                    zIndex: 10, background: 'rgba(255,255,255,0.2)',
                                    border: 'none', borderRadius: '50%', color: 'white',
                                    width: '40px', height: '40px', cursor: 'pointer',
                                    backdropFilter: 'blur(5px)'
                                }}
                            >
                                ✕
                            </button>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', flex: 1 }}>
                                <div style={{
                                    height: 'auto', minHeight: '300px',
                                    background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${selectedProject.image}) center/cover no-repeat`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    padding: '3rem'
                                }}>
                                    <div style={{ fontSize: '8rem', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}>
                                        {selectedProject.icon}
                                    </div>
                                </div>
                                <div style={{ padding: '3rem', overflowY: 'auto' }}>
                                    <span style={{
                                        color: selectedProject.accent, fontWeight: 800,
                                        textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem'
                                    }}>{selectedProject.category}</span>
                                    <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginTop: '0.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>{selectedProject.title}</h2>

                                    <div style={{ marginBottom: '2rem' }}>
                                        <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{t('project_detail_title')}</h4>
                                        <p style={{ color: theme === 'light' ? '#333' : '#ccc', lineHeight: '1.7' }}>{selectedProject.longDesc}</p>
                                    </div>

                                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                                        <div style={{ padding: '1.5rem', borderRadius: '16px', backgroundColor: theme === 'light' ? '#fff0f0' : 'rgba(231, 74, 59, 0.1)', borderLeft: '4px solid #e74a3b' }}>
                                            <h4 style={{ color: '#e74a3b', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>{t('project_challenge_title')}</h4>
                                            <p style={{ fontSize: '0.95rem', margin: 0 }}>{selectedProject.challenge}</p>
                                        </div>
                                        <div style={{ padding: '1.5rem', borderRadius: '16px', backgroundColor: theme === 'light' ? '#f0fff4' : 'rgba(28, 200, 138, 0.1)', borderLeft: '4px solid #1cc88a' }}>
                                            <h4 style={{ color: '#1cc88a', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>{t('project_solution_title')}</h4>
                                            <p style={{ fontSize: '0.95rem', margin: 0 }}>{selectedProject.solution}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        style={{
                                            marginTop: '2.5rem', width: '100%', padding: '1.2rem',
                                            borderRadius: '12px', border: 'none', background: selectedProject.accent,
                                            color: 'white', fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer',
                                            boxShadow: `0 10px 20px ${selectedProject.accent}44`
                                        }}
                                    >
                                        {t('project_done_btn')}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Projects;
