"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
    const [cartCount] = useState(2);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/images/logo-oso.png"
                        alt="Oso con Humita"
                        width={48}
                        height={48}
                        className={styles.logoImage}
                    />
                    <span className={styles.brandName}>Oso con Humita</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    <Link href="/tienda?categoria=humitas" className={styles.navLink}>
                        Humitas
                    </Link>
                    <Link href="/tienda?categoria=corbatines" className={styles.navLink}>
                        Corbatines
                    </Link>
                    <Link href="/tienda?categoria=gorras" className={styles.navLink}>
                        Gorras
                    </Link>
                    <Link href="/el-taller" className={styles.navLink}>
                        El Taller
                    </Link>
                    <Link href="/manual-del-dandi" className={styles.navLink}>
                        Manual del Dandi
                    </Link>
                </nav>

                {/* Actions */}
                <div className={styles.actions}>
                    <button className={styles.loginBtn}>Log in</button>
                    <button className={styles.cartBtn} aria-label="Carrito de compras">
                        <ShoppingBagIcon />
                        {cartCount > 0 && (
                            <span className={styles.cartCount}>{cartCount}</span>
                        )}
                    </button>
                    <button
                        className={styles.menuBtn}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Menú"
                    >
                        <MenuIcon />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className={styles.mobileMenu}>
                    <nav className={styles.mobileNav}>
                        <Link href="/tienda?categoria=humitas" onClick={() => setMobileMenuOpen(false)}>
                            Humitas
                        </Link>
                        <Link href="/tienda?categoria=corbatines" onClick={() => setMobileMenuOpen(false)}>
                            Corbatines
                        </Link>
                        <Link href="/tienda?categoria=gorras" onClick={() => setMobileMenuOpen(false)}>
                            Gorras
                        </Link>
                        <Link href="/el-taller" onClick={() => setMobileMenuOpen(false)}>
                            El Taller
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}

/* ========== ICONS ========== */

function OsoBearLogo({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Bear head shape */}
            <path
                d="M12 14C12 8.47715 16.4772 4 22 4H26C31.5228 4 36 8.47715 36 14V16H42C44.2091 16 46 17.7909 46 20V28C46 30.2091 44.2091 32 42 32H36V40C36 42.2091 34.2091 44 32 44H16C13.7909 44 12 42.2091 12 40V32H6C3.79086 32 2 30.2091 2 28V20C2 17.7909 3.79086 16 6 16H12V14Z"
                fill="currentColor"
            />
            {/* Eyes with blink animation */}
            <circle
                cx="18"
                cy="22"
                r="2.5"
                fill="var(--volt-lime)"
                className="animate-blink"
                style={{ animationDelay: "0.5s" }}
            />
            <circle
                cx="30"
                cy="22"
                r="2.5"
                fill="var(--volt-lime)"
                className="animate-blink"
                style={{ animationDelay: "0.6s" }}
            />
            {/* Nose */}
            <path d="M24 30L21 27H27L24 30Z" fill="var(--alabaster)" />
        </svg>
    );
}

function ShoppingBagIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
        </svg>
    );
}

function MenuIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
    );
}
