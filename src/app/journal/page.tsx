"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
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
            staggerChildren: 0.12,
            delayChildren: 0.2
        }
    }
};

const cardVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

/* Journal Articles Data */
const featuredArticle = {
    id: 1,
    title: "El Arte de la Humita: De Corbata a Ícono de Estilo",
    excerpt: "Un recorrido por la historia de nuestro accesorio insignia, desde su origen en las corbatas italianas hasta convertirse en el statement piece definitivo del dandy chileno.",
    category: "Historia",
    date: "15 Enero 2024",
    readTime: "8 min lectura",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=600&fit=crop",
    author: "El Oso"
};

const articles = [
    {
        id: 2,
        title: "5 Formas de Usar tu Pañuelo de Bolsillo",
        excerpt: "Guía visual para dominar el arte del pocket square y elevar cualquier outfit.",
        category: "Guías",
        date: "10 Enero 2024",
        readTime: "5 min lectura",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "La Sostenibilidad No Es una Tendencia",
        excerpt: "Por qué el upcycling es el futuro de la moda y cómo estamos liderando el cambio.",
        category: "Filosofía",
        date: "5 Enero 2024",
        readTime: "6 min lectura",
        image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "Corbatín vs Humita: ¿Cuál es para Ti?",
        excerpt: "Las diferencias sutiles que marcan estilos distintos. Encuentra tu match perfecto.",
        category: "Guías",
        date: "28 Diciembre 2023",
        readTime: "4 min lectura",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "Los Artesanos Detrás del Oso",
        excerpt: "Conoce a las manos expertas que transforman cada corbata en una obra de arte.",
        category: "Comunidad",
        date: "20 Diciembre 2023",
        readTime: "7 min lectura",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "El Regreso del Dandy Chileno",
        excerpt: "Cómo la nueva generación está redefiniendo la elegancia masculina en Chile.",
        category: "Tendencias",
        date: "15 Diciembre 2023",
        readTime: "5 min lectura",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=400&fit=crop"
    }
];

const categories = ["Todos", "Historia", "Guías", "Filosofía", "Comunidad", "Tendencias"];

export default function JournalPage() {
    const heroRef = useRef(null);
    const articlesRef = useRef(null);

    const heroInView = useInView(heroRef, { once: true });
    const articlesInView = useInView(articlesRef, { once: true, margin: "-50px" });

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
                            El Journal
                        </motion.span>
                        <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                            Historias de<br />
                            <span className={styles.accent}>Estilo & Oficio</span>
                        </motion.h1>
                        <motion.p className={styles.heroSubtitle} variants={fadeInUp}>
                            Exploramos el mundo del neo-sartorialismo, la sostenibilidad y el arte
                            de vestir con intención. Guías, historias y reflexiones del Oso.
                        </motion.p>
                    </motion.div>
                </section>

                {/* Featured Article */}
                <section className={styles.featured}>
                    <div className={styles.container}>
                        <motion.a
                            href={`/journal/${featuredArticle.id}`}
                            className={styles.featuredCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            whileHover={{ y: -8 }}
                        >
                            <div className={styles.featuredImage}>
                                <img src={featuredArticle.image} alt={featuredArticle.title} />
                                <span className={styles.featuredBadge}>Destacado</span>
                            </div>
                            <div className={styles.featuredContent}>
                                <div className={styles.articleMeta}>
                                    <span className={styles.articleCategory}>{featuredArticle.category}</span>
                                    <span className={styles.articleDate}>{featuredArticle.date}</span>
                                    <span className={styles.articleTime}>{featuredArticle.readTime}</span>
                                </div>
                                <h2 className={styles.featuredTitle}>{featuredArticle.title}</h2>
                                <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>
                                <span className={styles.readMore}>Leer artículo →</span>
                            </div>
                        </motion.a>
                    </div>
                </section>

                {/* Articles Grid */}
                <section className={styles.articles} ref={articlesRef}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.sectionHeader}
                            initial="hidden"
                            animate={articlesInView ? "visible" : "hidden"}
                            variants={fadeInUp}
                        >
                            <h2 className={styles.sectionTitle}>Últimas Publicaciones</h2>
                        </motion.div>

                        <motion.div
                            className={styles.articlesGrid}
                            initial="hidden"
                            animate={articlesInView ? "visible" : "hidden"}
                            variants={staggerContainer}
                        >
                            {articles.map((article) => (
                                <motion.a
                                    key={article.id}
                                    href={`/journal/${article.id}`}
                                    className={styles.articleCard}
                                    variants={cardVariant}
                                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                >
                                    <div className={styles.articleImage}>
                                        <img src={article.image} alt={article.title} />
                                    </div>
                                    <div className={styles.articleContent}>
                                        <div className={styles.articleMeta}>
                                            <span className={styles.articleCategory}>{article.category}</span>
                                            <span className={styles.articleTime}>{article.readTime}</span>
                                        </div>
                                        <h3 className={styles.articleTitle}>{article.title}</h3>
                                        <p className={styles.articleExcerpt}>{article.excerpt}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className={styles.newsletter}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.newsletterContent}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className={styles.newsletterTitle}>
                                El Correo del Oso
                            </h2>
                            <p className={styles.newsletterText}>
                                Recibe historias, guías de estilo y acceso anticipado a nuevas colecciones.
                                Prometemos: cero spam, 100% sustancia.
                            </p>
                            <form className={styles.newsletterForm}>
                                <input
                                    type="email"
                                    placeholder="tu@email.com"
                                    className={styles.newsletterInput}
                                />
                                <button type="submit" className={styles.newsletterButton}>
                                    Suscribirse
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppConserje phoneNumber="56912345678" />
        </>
    );
}
