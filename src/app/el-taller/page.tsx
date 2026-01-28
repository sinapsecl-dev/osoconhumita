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
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

/* Process Steps Data */
const processSteps = [
    {
        number: "01",
        title: "Búsqueda & Selección",
        description: "Recorremos tiendas vintage, mercados de pulgas y colecciones privadas buscando corbatas de seda italiana con historia. Solo el 5% pasa nuestra inspección de calidad.",
        icon: "🔍"
    },
    {
        number: "02",
        title: "Deconstrucción",
        description: "Cada corbata es cuidadosamente desarmada a mano. Separamos la seda, el forro y las costuras con la precisión de un sastre del siglo pasado.",
        icon: "✂️"
    },
    {
        number: "03",
        title: "Reimaginación",
        description: "Nuestros diseñadores visualizan el potencial de cada pieza. Bocetamos, experimentamos y creamos patrones únicos que honran el material original.",
        icon: "✏️"
    },
    {
        number: "04",
        title: "Confección Artesanal",
        description: "Manos expertas transforman la seda en humitas, corbatines y accesorios. Cada puntada es un tributo a la artesanía tradicional chilena.",
        icon: "🧵"
    },
    {
        number: "05",
        title: "Control de Calidad",
        description: "Revisamos cada pieza bajo lupa. Solo los productos que cumplen nuestros estándares de excelencia llevan la etiqueta Oso con Humita.",
        icon: "✓"
    }
];

/* Values Data */
const values = [
    {
        title: "Sostenibilidad Real",
        description: "No hablamos de sostenibilidad, la practicamos. Cada pieza rescata materiales que de otro modo terminarían en vertederos.",
        stat: "100%",
        statLabel: "Materiales reciclados"
    },
    {
        title: "Artesanía Local",
        description: "Trabajamos con artesanos chilenos que preservan técnicas de sastrería tradicional transmitidas por generaciones.",
        stat: "15+",
        statLabel: "Artesanos colaboradores"
    },
    {
        title: "Piezas Únicas",
        description: "Como cada corbata vintage es irrepetible, cada accesorio que creamos es único. Nunca encontrarás dos iguales.",
        stat: "0",
        statLabel: "Piezas repetidas"
    }
];

export default function ElTallerPage() {
    const heroRef = useRef(null);
    const processRef = useRef(null);
    const valuesRef = useRef(null);
    const storyRef = useRef(null);

    const heroInView = useInView(heroRef, { once: true });
    const processInView = useInView(processRef, { once: true, margin: "-100px" });
    const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
    const storyInView = useInView(storyRef, { once: true, margin: "-100px" });

    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero Section */}
                <section className={styles.hero} ref={heroRef}>
                    <div className={styles.heroOverlay} />
                    <motion.div
                        className={styles.heroContent}
                        initial="hidden"
                        animate={heroInView ? "visible" : "hidden"}
                        variants={staggerContainer}
                    >
                        <motion.span className={styles.heroTag} variants={fadeInUp}>
                            Nuestro Taller
                        </motion.span>
                        <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                            Donde la Historia<br />
                            <span className={styles.accent}>Renace</span>
                        </motion.h1>
                        <motion.p className={styles.heroSubtitle} variants={fadeInUp}>
                            Un viaje desde la corbata olvidada hasta el accesorio que definirá tu estilo.
                            Conoce el proceso artesanal detrás de cada pieza Oso con Humita.
                        </motion.p>
                    </motion.div>
                </section>

                {/* Process Section */}
                <section className={styles.process} ref={processRef}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.sectionHeader}
                            initial="hidden"
                            animate={processInView ? "visible" : "hidden"}
                            variants={fadeInUp}
                        >
                            <span className={styles.sectionTag}>El Proceso</span>
                            <h2 className={styles.sectionTitle}>De Corbata a Obra de Arte</h2>
                            <p className={styles.sectionSubtitle}>
                                Cada paso está diseñado para honrar el material original mientras le damos nueva vida
                            </p>
                        </motion.div>

                        <motion.div
                            className={styles.processGrid}
                            initial="hidden"
                            animate={processInView ? "visible" : "hidden"}
                            variants={staggerContainer}
                        >
                            {processSteps.map((step) => (
                                <motion.div
                                    key={step.number}
                                    className={styles.processCard}
                                    variants={scaleIn}
                                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                >
                                    <div className={styles.processNumber}>{step.number}</div>
                                    <div className={styles.processIcon}>{step.icon}</div>
                                    <h3 className={styles.processTitle}>{step.title}</h3>
                                    <p className={styles.processDescription}>{step.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Manifesto Quote */}
                        <motion.div
                            className={styles.manifesto}
                            initial={{ opacity: 0, y: 30 }}
                            animate={processInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <p className={styles.manifestoQuote}>
                                "Rescatamos el pasado para vestir tu futuro"
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Values Section */}
                <section className={styles.values} ref={valuesRef}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.sectionHeader}
                            initial="hidden"
                            animate={valuesInView ? "visible" : "hidden"}
                            variants={fadeInUp}
                        >
                            <span className={styles.sectionTag}>Nuestros Valores</span>
                            <h2 className={styles.sectionTitle}>Más que Moda, Filosofía</h2>
                        </motion.div>

                        <motion.div
                            className={styles.valuesGrid}
                            initial="hidden"
                            animate={valuesInView ? "visible" : "hidden"}
                            variants={staggerContainer}
                        >
                            {values.map((value) => (
                                <motion.div
                                    key={value.title}
                                    className={styles.valueCard}
                                    variants={scaleIn}
                                >
                                    <div className={styles.valueStat}>
                                        <span className={styles.statNumber}>{value.stat}</span>
                                        <span className={styles.statLabel}>{value.statLabel}</span>
                                    </div>
                                    <h3 className={styles.valueTitle}>{value.title}</h3>
                                    <p className={styles.valueDescription}>{value.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Story Section */}
                <section className={styles.story} ref={storyRef}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.storyContent}
                            initial="hidden"
                            animate={storyInView ? "visible" : "hidden"}
                            variants={staggerContainer}
                        >
                            <motion.span className={styles.sectionTag} variants={fadeInUp}>
                                Nuestra Historia
                            </motion.span>
                            <motion.h2 className={styles.storyTitle} variants={fadeInUp}>
                                El Origen del Oso
                            </motion.h2>
                            <motion.div className={styles.storyText} variants={fadeInUp}>
                                <p>
                                    Todo comenzó en un mercado de antigüedades de Valparaíso. Una caja olvidada
                                    llena de corbatas de seda italiana de los años 60. Sedas que alguna vez
                                    adornaron los cuellos de caballeros elegantes, ahora destinadas al olvido.
                                </p>
                                <p>
                                    Vimos potencial donde otros vieron desecho. Esas corbatas no eran basura,
                                    eran historias esperando ser contadas de nuevo. Así nació Oso con Humita:
                                    de la convicción de que lo verdaderamente elegante no se descarta, se transforma.
                                </p>
                                <p>
                                    Hoy, cada pieza que creamos lleva consigo décadas de historia. Una humita
                                    puede estar hecha de una corbata que asistió a bodas, reuniones importantes,
                                    celebraciones familiares. Esa energía, esa historia, ahora es tuya.
                                </p>
                            </motion.div>
                            <motion.a
                                href="/tienda"
                                className={styles.storyLink}
                                variants={fadeInUp}
                                whileHover={{ x: 8 }}
                            >
                                Descubre la Colección →
                            </motion.a>
                        </motion.div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className={styles.cta}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.ctaContent}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className={styles.ctaTitle}>
                                ¿Listo para vestir historia?
                            </h2>
                            <p className={styles.ctaText}>
                                Cada pieza es única. Encuentra la tuya antes de que alguien más la descubra.
                            </p>
                            <a href="/tienda" className={styles.ctaButton}>
                                Ir a la Tienda
                            </a>
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppConserje phoneNumber="56912345678" />
        </>
    );
}
