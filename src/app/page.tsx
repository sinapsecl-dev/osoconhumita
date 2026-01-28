"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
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
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

const manifestoStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const manifestoItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function Home() {
  const categoriesRef = useRef(null);
  const manifestoRef = useRef(null);

  const categoriesInView = useInView(categoriesRef, { once: true, margin: "-100px" });
  const manifestoInView = useInView(manifestoRef, { once: true, margin: "-100px" });

  return (
    <>
      <Header />
      <main className={styles.main}>
        <Hero />

        {/* Featured Categories Section */}
        <section className={styles.categories} ref={categoriesRef}>
          <div className={styles.container}>
            <motion.div
              initial="hidden"
              animate={categoriesInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className={styles.sectionHeader}
            >
              <span className={styles.sectionTag}>Nuestros Accesorios</span>
              <h2 className={styles.sectionTitle}>
                Resalta Tu Personalidad
              </h2>
              <p className={styles.sectionSubtitle}>
                Piezas únicas nacidas de materiales vintage con historia
              </p>
            </motion.div>

            <motion.div
              className={styles.categoryGrid}
              initial="hidden"
              animate={categoriesInView ? "visible" : "hidden"}
              variants={staggerContainer}
            >
              {/* Row 1 */}
              <CategoryCard
                title="Humitas de Lazo"
                image="/images/categories/humita.webp"
                href="/tienda?categoria=humitas"
                badge="Bestseller"
                index={0}
              />
              <CategoryCard
                title="Corbatines Adulto"
                image="/images/categories/corbatines.webp"
                href="/tienda?categoria=corbatines"
                index={1}
              />
              <CategoryCard
                title="Gorras & Boinas"
                image="/images/categories/gorras.jpg"
                href="/tienda?categoria=gorras"
                badge="Nuevo"
                index={2}
              />
              <CategoryCard
                title="Pañuelos de Cuello"
                image="/images/categories/panuelos-cuello.webp"
                href="/tienda?categoria=panuelos-cuello"
                index={3}
              />
              <CategoryCard
                title="Pañuelos de Bolsillo"
                image="/images/categories/panuelos-bolsillo.webp"
                href="/tienda?categoria=panuelos-bolsillo"
                index={4}
              />

              {/* Row 2 */}
              <CategoryCard
                title="Suspensores"
                image="/images/categories/suspensores.webp"
                href="/tienda?categoria=suspensores"
                index={5}
              />
              <CategoryCard
                title="Corbatas"
                image="/images/categories/corbatas.webp"
                href="/tienda?categoria=corbatas"
                index={6}
              />
              <CategoryCard
                title="Prendedores Vintage"
                image="/images/categories/prendedores.webp"
                href="/tienda?categoria=prendedores"
                index={7}
              />
              <CategoryCard
                title="Colleras"
                image="/images/categories/colleras.webp"
                href="/tienda?categoria=colleras"
                index={8}
              />
              <CategoryCard
                title="Pisacorbatas"
                image="/images/categories/pisacorbatas.webp"
                href="/tienda?categoria=pisacorbatas"
                index={9}
              />
            </motion.div>
          </div>
        </section>

        {/* Manifesto Section */}
        <section className={styles.manifesto} ref={manifestoRef}>
          <div className={styles.container}>
            <motion.div
              className={styles.manifestoContent}
              initial="hidden"
              animate={manifestoInView ? "visible" : "hidden"}
              variants={manifestoStagger}
            >
              <motion.span
                className={styles.manifestoTag}
                variants={manifestoItem}
              >
                Nuestro Manifiesto
              </motion.span>
              <motion.h2
                className={styles.manifestoHeadline}
                variants={manifestoItem}
              >
                Rescatamos el pasado para vestir tu futuro.
              </motion.h2>
              <motion.p
                className={styles.manifestoText}
                variants={manifestoItem}
              >
                Cada pieza Oso con Humita nace de una corbata de seda italiana
                con historia. Las desarmamos, reimaginamos y transformamos en
                accesorios únicos que desafían el tiempo y las tendencias.
              </motion.p>
              <motion.a
                href="/el-taller"
                className={styles.manifestoLink}
                variants={manifestoItem}
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Conoce el proceso →
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppConserje phoneNumber="56912345678" />
    </>
  );
}

/* Category Card Component with Animation */
interface CategoryCardProps {
  title: string;
  description?: string;
  image: string;
  href: string;
  badge?: string;
  index: number;
}

function CategoryCard({ title, description, image, href, badge, index }: CategoryCardProps) {
  return (
    <motion.a
      href={href}
      className={styles.categoryCard}
      variants={cardVariant}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`${styles.categoryImage} product-image`}>
        <motion.img
          src={image}
          alt={title}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        {badge && (
          <motion.span
            className={styles.categoryBadge}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
          >
            {badge}
          </motion.span>
        )}
      </div>
      <div className={styles.categoryInfo}>
        <h3 className={styles.categoryTitle}>{title}</h3>
        {description && <p className={styles.categoryDescription}>{description}</p>}
      </div>
    </motion.a>
  );
}
