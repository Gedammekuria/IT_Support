import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = ({ theme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! How can NewScope IT Support help you today?", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const messagesEndRef = React.useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        const newMessages = [...messages, { text: userMsg, isBot: false }];
        setMessages(newMessages);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg,
                    history: messages.slice(-5).map(m => ({ text: m.text, isBot: m.isBot }))
                })
            });
            const data = await response.json();

            setMessages(prev => [...prev, {
                text: data.reply || "Thinking...",
                isBot: true
            }]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, {
                text: "Sorry, I'm having trouble connecting to my brain. Please try again later!",
                isBot: true
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="chatbot-container" style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 2000 }}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0, y: 100 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0, opacity: 0, y: 100 }}
                        className="chat-window"
                        style={{
                            width: '350px',
                            height: '450px',
                            backgroundColor: theme === 'light' ? 'white' : '#1e1e1e',
                            color: theme === 'light' ? '#333' : '#f0f0f0',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            overflow: 'hidden',
                            marginBottom: '1rem',
                            border: theme === 'dark' ? '1px solid #333' : 'none'
                        }}
                    >
                        {/* Header */}
                        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <div style={{ position: 'relative' }}>
                                    <MessageSquare size={24} />
                                    <span style={{
                                        position: 'absolute', bottom: -2, right: -2,
                                        width: '10px', height: '10px', backgroundColor: '#22c55e',
                                        borderRadius: '50%', border: '2px solid white'
                                    }} />
                                </div>
                                <span style={{ fontWeight: 700 }}>NewScope Support AI</span>
                            </div>
                            <X size={20} onClick={() => setIsOpen(false)} style={{ cursor: 'pointer' }} />
                        </div>

                        {/* Messages */}
                        <div style={{ flex: 1, padding: '1.2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {messages.map((msg, i) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    key={i}
                                    style={{
                                        alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                                        backgroundColor: msg.isBot ? (theme === 'light' ? '#f0f4f8' : '#2d2d2d') : 'var(--primary)',
                                        color: msg.isBot ? (theme === 'light' ? '#333' : '#eee') : 'white',
                                        padding: '0.8rem 1.2rem',
                                        borderRadius: msg.isBot ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                                        maxWidth: '85%',
                                        fontSize: '0.95rem',
                                        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    {msg.text}
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div style={{ alignSelf: 'flex-start', backgroundColor: theme === 'light' ? '#f0f4f8' : '#2d2d2d', padding: '0.8rem 1.2rem', borderRadius: '18px 18px 18px 4px' }}>
                                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }}>•</motion.span>
                                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>•</motion.span>
                                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>•</motion.span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: theme === 'light' ? '1px solid #eee' : '1px solid #333', display: 'flex', gap: '0.5rem', background: theme === 'light' ? '#fff' : '#1a1a1a' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                style={{
                                    flex: 1,
                                    padding: '0.6rem',
                                    border: theme === 'light' ? '1px solid #ddd' : '1px solid #333',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    backgroundColor: theme === 'light' ? '#fff' : '#222',
                                    color: theme === 'light' ? '#333' : '#fff'
                                }}
                            />
                            <button
                                type="submit"
                                style={{
                                    backgroundColor: 'var(--primary)',
                                    color: 'white',
                                    padding: '0.7rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '65px',
                    height: '65px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: '0 8px 25px rgba(0,74,173,0.4)',
                    border: 'none',
                    cursor: 'pointer'
                }}
            >
                <MessageSquare size={32} />
            </motion.button>
        </div>
    );
};

export default ChatBot;
