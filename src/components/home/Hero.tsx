"use client";

import { motion } from "framer-motion";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            {/* Video/Image Background */}
            <div className={styles.background}>
                <div className={styles.overlay} />
                <div className={styles.gradientOverlay} />
                <div
                    className={styles.media}
                    style={{
                        backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEYjJwsQ8-j3KnPQl5aQgrL5WAKNUk-EmIRfYiC314dXoV7GUibhJcy0gKd1nJ7lpvG_rZhv_e127vJNiNisnQIIp7oEZoSlpre-gcE-jSMP-_fAgIgOwCAQ4immY_IWVPQyKSSWYglLnOgR4v0q1Y1IapYF7e7QdBHQavbZu_a5hY-LglZRwKpg2xnEvfjsGea7vMfE5zJkhohLyRjcu1XszJ9kwf_opuEpiQTSiVyQf2IhZoNBEYV8xQvG3c3pz6maDvyi_kGCM')`,
                    }}
                />
            </div>

            {/* Hero Content */}
            <div className={styles.content}>
                {/* Badge */}
                <motion.div
                    className={styles.badge}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <span className={styles.badgeDot} />
                    Nueva Colección 2026
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    className={styles.headline}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    No es viejo.
                    <br />
                    <span className={styles.headlineAccent}>Es Clásico.</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    className={styles.subheadline}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    Upcycling de lujo para la era digital. Donde la sastrería tradicional
                    se encuentra con la estética neo-brutalista.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    className={styles.ctas}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <a href="/tienda" className={styles.ctaPrimary}>
                        Ir a la Tienda
                        <ArrowIcon />
                    </a>
                    <a href="el-taller" className={styles.ctaSecondary}>
                        Descubrir la Historia
                    </a>
                </motion.div>
            </div>

            {/* Marquee Strip */}
            <div className={styles.marqueeContainer}>
                <div className={styles.marquee}>
                    <MarqueeContent />
                    <MarqueeContent />
                </div>
            </div>
        </section>
    );
}

function MarqueeContent() {
    return (
        <>
            <span className={styles.marqueeText}>Neo-Sartorial</span>
            <span className={styles.marqueeStar}>*</span>
            <span className={styles.marqueeText}>Handmade in Chile</span>
            <span className={styles.marqueeStar}>*</span>
            <span className={styles.marqueeText}>Upcycled Luxury</span>
            <span className={styles.marqueeStar}>*</span>
        </>
    );
}

function ArrowIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
        </svg>
    );
}
