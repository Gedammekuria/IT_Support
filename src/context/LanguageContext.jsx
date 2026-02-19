import React, { createContext, useContext, useState, useMemo } from 'react';
import translations from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');

    const toggleLang = () => {
        setLang(prev => {
            const next = prev === 'en' ? 'am' : 'en';
            localStorage.setItem('lang', next);
            return next;
        });
    };

    // useMemo ensures context value only changes when lang actually changes.
    // t() is defined inside useMemo so it always reads the correct lang.
    const contextValue = useMemo(() => {
        const t = (key) => {
            const dict = translations[lang];
            if (dict && dict[key] !== undefined) return dict[key];
            const fallback = translations['en'];
            return (fallback && fallback[key] !== undefined) ? fallback[key] : key;
        };
        return { lang, toggleLang, t };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lang]);

    return (
        <LanguageContext.Provider value={contextValue}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used inside a LanguageProvider');
    }
    return context;
};
