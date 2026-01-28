"use client";

import { useRef, useState } from "react";
import { motion, useInView, Variants, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppConserje from "@/components/layout/WhatsAppConserje";
import styles from "./page.module.css";

/* Animation Variants */
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const imageVariant: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

/* Lookbook Data */
const lookbookItems = [
    {
        id: 1,
        title: "El Caballero Moderno",
        category: "Humitas",
        description: "Donde la tradición se encuentra con el street style contemporáneo.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
        size: "large"
    },
    {
        id: 2,
        title: "Atardecer Porteño",
        category: "Corbatines",
        description: "Inspirado en los colores de Valparaíso al caer el sol.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop",
        size: "medium"
    },
    {
        id: 3,
        title: "Vintage Revival",
        category: "Pañuelos",
        description: "Patrones de los años 60 reimaginados para el siglo XXI.",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=900&fit=crop",
        size: "tall"
    },
    {
        id: 4,
        title: "El Dandy Chileno",
        category: "Suspensores",
        description: "Elegancia sin esfuerzo, actitud con historia.",
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&h=600&fit=crop",
        size: "medium"
    },
    {
        id: 5,
        title: "Neo-Sartorial",
        category: "Humitas",
        description: "La humita como statement piece definitivo.",
        image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&h=800&fit=crop",
        size: "large"
    },
    {
        id: 6,
        title: "Herencia Textil",
        category: "Corbatas",
        description: "Sedas italianas con décadas de historia.",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop",
        size: "medium"
    },
    {
        id: 7,
        title: "Minimalismo con Carácter",
        category: "Colleras",
        description: "Los detalles que hacen la diferencia.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=900&fit=crop",
        size: "tall"
    },
    {
        id: 8,
        title: "Bohemio Elegante",
        category: "Gorras",
        description: "Para quienes rompen reglas con estilo.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
        size: "medium"
    }
];

const categories = ["Todos", "Humitas", "Corbatines", "Pañuelos", "Suspensores", "Gorras", "Colleras", "Corbatas"];

export default function LookbookPage() {
    const heroRef = useRef(null);
    const galleryRef = useRef(null);
    const [activeFilter, setActiveFilter] = useState("Todos");
    const [selectedItem, setSelectedItem] = useState<typeof lookbookItems[0] | null>(null);

    const heroInView = useInView(heroRef, { once: true });
    const galleryInView = useInView(galleryRef, { once: true, margin: "-50px" });

    const filteredItems = activeFilter === "Todos"
        ? lookbookItems
        : lookbookItems.filter(item => item.category === activeFilter);

    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero Section */}
                <section className={styles.hero} ref={heroRef}>
                    <motion.div
                        className={styles.heroContent}
                        initial="hidden"
                        animate={heroInView ? "visible" : "hidden"}
                        variants={staggerContainer}
                    >
                        <motion.span className={styles.heroTag} variants={fadeInUp}>
                            Lookbook 2024
                        </motion.span>
                        <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                            Historias que<br />
                            <span className={styles.accent}>Se Visten</span>
                        </motion.h1>
                        <motion.p className={styles.heroSubtitle} variants={fadeInUp}>
                            Una galería visual de cómo nuestras piezas cobran vida en quienes las usan.
                            Inspiración real de estilo neo-sartorial.
                        </motion.p>
                    </motion.div>
                </section>

                {/* Gallery Section */}
                <section className={styles.gallery} ref={galleryRef}>
                    <div className={styles.container}>
                        {/* Filters */}
                        <motion.div
                            className={styles.filters}
                            initial={{ opacity: 0, y: 20 }}
                            animate={galleryInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5 }}
                        >
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`${styles.filterBtn} ${activeFilter === category ? styles.active : ""}`}
                                    onClick={() => setActiveFilter(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </motion.div>

                        {/* Masonry Grid */}
                        <motion.div
                            className={styles.masonryGrid}
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        className={`${styles.gridItem} ${styles[item.size]}`}
                                        variants={imageVariant}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        whileHover={{ scale: 1.02 }}
                                        onClick={() => setSelectedItem(item)}
                                    >
                                        <div className={styles.imageWrapper}>
                                            <img src={item.image} alt={item.title} />
                                            <div className={styles.itemOverlay}>
                                                <span className={styles.itemCategory}>{item.category}</span>
                                                <h3 className={styles.itemTitle}>{item.title}</h3>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </section>

                {/* Modal */}
                <AnimatePresence>
                    {selectedItem && (
                        <motion.div
                            className={styles.modal}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedItem(null)}
                        >
                            <motion.div
                                className={styles.modalContent}
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    className={styles.modalClose}
                                    onClick={() => setSelectedItem(null)}
                                >
                                    ✕
                                </button>
                                <div className={styles.modalImage}>
                                    <img src={selectedItem.image} alt={selectedItem.title} />
                                </div>
                                <div className={styles.modalInfo}>
                                    <span className={styles.modalCategory}>{selectedItem.category}</span>
                                    <h2 className={styles.modalTitle}>{selectedItem.title}</h2>
                                    <p className={styles.modalDescription}>{selectedItem.description}</p>
                                    <a href="/tienda" className={styles.modalLink}>
                                        Ver productos similares →
                                    </a>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
            <WhatsAppConserje phoneNumber="56912345678" />
        </>
    );
}
