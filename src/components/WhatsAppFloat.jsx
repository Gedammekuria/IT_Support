import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_NUMBER = '251934955099';
const WHATSAPP_MESSAGE = encodeURIComponent(
    'Hello NewScope! I found you online and I\'d like to discuss a project with you.'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const WhatsAppFloat = () => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <>
            <style>{`
                @keyframes wa-pulse {
                    0%   { transform: scale(1);   box-shadow: 0 0 0 0   rgba(37, 211, 102, 0.5); }
                    70%  { transform: scale(1.05); box-shadow: 0 0 0 18px rgba(37, 211, 102, 0);   }
                    100% { transform: scale(1);   box-shadow: 0 0 0 0   rgba(37, 211, 102, 0);   }
                }
                .wa-float-btn {
                    position: fixed;
                    bottom: 5.5rem;
                    left: 1.8rem;
                    z-index: 9999;
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: #25D366;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    border: none;
                    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5);
                    animation: wa-pulse 2s infinite;
                    transition: transform 0.2s ease, background 0.2s ease;
                    text-decoration: none;
                }
                .wa-float-btn:hover {
                    background: #20b558;
                    transform: scale(1.08) !important;
                    animation: none;
                }
                .wa-tooltip {
                    position: fixed;
                    bottom: 7rem;
                    left: 5.4rem;
                    background: #1a1a1a;
                    color: #fff;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    white-space: nowrap;
                    pointer-events: none;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                }
                .wa-tooltip::after {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: -6px;
                    transform: translateY(-50%);
                    border: 6px solid transparent;
                    border-right-color: #1a1a1a;
                    border-left: none;
                }
            `}</style>

            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        className="wa-tooltip"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        💬 Chat on WhatsApp
                    </motion.div>
                )}
            </AnimatePresence>

            <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-float-btn"
                aria-label="Chat with us on WhatsApp"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
            >
                {/* WhatsApp SVG Icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    width="32"
                    height="32"
                    fill="white"
                >
                    <path d="M16.002 3C9.375 3 4 8.373 4 15a11.93 11.93 0 0 0 1.676 6.168L4 29l8.054-1.655A12.007 12.007 0 0 0 16.002 28c6.627 0 12-5.373 12-12S22.629 3 16.002 3zm0 21.818a9.845 9.845 0 0 1-4.993-1.36l-.358-.213-3.718.764.786-3.626-.234-.372A9.782 9.782 0 0 1 6.18 15c0-5.415 4.408-9.818 9.822-9.818S25.824 9.585 25.824 15 21.418 24.818 16.002 24.818zm5.39-7.346c-.295-.147-1.746-.86-2.017-.957-.27-.098-.467-.147-.664.148-.196.294-.762.957-.934 1.153-.172.195-.344.22-.638.073-.295-.147-1.244-.459-2.37-1.46-.876-.78-1.467-1.745-1.64-2.04-.17-.295-.018-.454.129-.6.132-.132.295-.344.442-.516.148-.172.197-.295.296-.492.098-.196.049-.37-.025-.516-.073-.147-.664-1.6-.91-2.19-.24-.576-.483-.497-.664-.506l-.566-.01c-.196 0-.516.073-.786.369s-1.031 1.008-1.031 2.457c0 1.449 1.055 2.85 1.203 3.047.147.197 2.077 3.17 5.034 4.446.703.303 1.252.484 1.679.62.706.224 1.348.192 1.856.116.566-.083 1.746-.714 1.993-1.404.245-.689.245-1.28.172-1.404-.073-.122-.27-.196-.565-.344z" />
                </svg>
            </a>
        </>
    );
};

export default WhatsAppFloat;
