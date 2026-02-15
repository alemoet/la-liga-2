import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LandingPageProps {
    onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
    const { t } = useLanguage();

    return (
        <div className="fixed inset-0 z-[100] bg-[#101927] flex flex-col items-center justify-center overflow-hidden">
            {/* Abstract Background Shapes */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.2, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-20 -right-20 w-96 h-96 bg-[#FF0046] rounded-full blur-[100px]"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1.1 }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1 }}
                className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-[#FF8D00] rounded-full blur-[120px]"
            />

            {/* Content */}
            <div className="relative z-10 text-center flex flex-col items-center">
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8 p-6 bg-gradient-to-br from-[#FF0046] to-[#c70036] rounded-3xl shadow-[0_0_50px_rgba(255,0,70,0.5)]"
                >
                    <Trophy className="w-24 h-24 text-white" />
                </motion.div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4"
                >
                    LALIGA <span className="text-[#FF0046]">HUB</span>
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-slate-300 text-lg md:text-xl font-medium tracking-wide mb-12 uppercase"
                >
                    {t('home.tagline')}
                </motion.p>

                <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onEnter}
                    className="group relative px-8 py-4 bg-white text-[#101927] rounded-full font-black text-lg tracking-wider overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        {t('home.enter')} <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF0046] to-[#FF8D00] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </motion.button>
            </div>
        </div>
    );
};

export default LandingPage;