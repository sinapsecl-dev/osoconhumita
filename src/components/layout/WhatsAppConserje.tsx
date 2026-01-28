"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./WhatsAppConserje.module.css";

interface WhatsAppConserjeProps {
    phoneNumber?: string;
    message?: string;
}

export default function WhatsAppConserje({
    phoneNumber = "56912345678", // Replace with actual number
    message = "Hola Sastre, necesito asesoría de estilo...",
}: WhatsAppConserjeProps) {
    const [isHovered, setIsHovered] = useState(false);

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className={styles.container}>
            {/* Tooltip */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        className={styles.tooltip}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className={styles.tooltipText}>
                            ¿Necesitas ayuda con tu nudo?
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bear Peek Animation */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        className={styles.bearPeek}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <BearPeekIcon />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.button}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-label="Contactar vía WhatsApp"
            >
                <div className={styles.buttonGlow} />
                <ConciergeIcon />
            </a>
        </div>
    );
}

/* Concierge Bell Icon (vintage hotel style) */
function ConciergeIcon() {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Bell dome */}
            <path d="M12 4C7.58 4 4 7.58 4 12h16c0-4.42-3.58-8-8-8z" />
            {/* Bell base */}
            <rect x="2" y="12" width="20" height="3" rx="1" />
            {/* Bell top */}
            <circle cx="12" cy="3" r="1" />
            {/* Table line */}
            <line x1="2" y1="19" x2="22" y2="19" />
            {/* Table legs */}
            <line x1="6" y1="19" x2="6" y2="21" />
            <line x1="18" y1="19" x2="18" y2="21" />
        </svg>
    );
}

/* Bear peeking from side */
function BearPeekIcon() {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 48 48"
            fill="currentColor"
        >
            {/* Simplified bear face peeking */}
            <ellipse cx="24" cy="28" rx="12" ry="10" />
            {/* Ears */}
            <circle cx="15" cy="20" r="5" />
            <circle cx="33" cy="20" r="5" />
            {/* Eyes */}
            <circle cx="20" cy="26" r="2" fill="var(--volt-lime)" />
            <circle cx="28" cy="26" r="2" fill="var(--volt-lime)" />
            {/* Nose */}
            <ellipse cx="24" cy="32" rx="2" ry="1.5" fill="var(--alabaster)" />
        </svg>
    );
}
