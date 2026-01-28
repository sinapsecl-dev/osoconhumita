import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandColumn}>
                        <div className={styles.logo}>
                            <Image
                                src="/images/logo-oso.png"
                                alt="Oso con Humita"
                                width={40}
                                height={40}
                                className={styles.logoImage}
                            />
                            <span className={styles.brandName}>Oso con Humita</span>
                        </div>
                        <p className={styles.brandDescription}>
                            Reimaginando la elegancia clásica a través de la sostenibilidad y
                            la innovación digital. Diseñado y confeccionado a mano en Chile.
                        </p>
                    </div>

                    {/* Explore Column */}
                    <div className={styles.linkColumn}>
                        <h4 className={styles.columnTitle}>Explorar</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <Link href="/tienda">Tienda</Link>
                            </li>
                            <li>
                                <Link href="/lookbook">Lookbook</Link>
                            </li>
                            <li>
                                <Link href="/el-taller">El Taller</Link>
                            </li>
                            <li>
                                <Link href="/journal">Journal</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className={styles.linkColumn}>
                        <h4 className={styles.columnTitle}>Legal</h4>
                        <ul className={styles.linkList}>
                            <li>
                                <Link href="/privacidad">Privacidad</Link>
                            </li>
                            <li>
                                <Link href="/terminos">Términos</Link>
                            </li>
                            <li>
                                <Link href="/envios">Envíos</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className={styles.newsletterColumn}>
                        <h4 className={styles.columnTitle}>Únete al Club del Oso</h4>
                        <p className={styles.newsletterDescription}>
                            Cero spam, solo estilo.
                        </p>
                        <form className={styles.newsletterForm}>
                            <input
                                type="email"
                                placeholder="tu@email.com"
                                className={styles.newsletterInput}
                                aria-label="Email para newsletter"
                            />
                            <button type="submit" className={styles.newsletterButton}>
                                OK
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} Oso con Humita. Todos los derechos
                        reservados.
                    </p>
                    <div className={styles.socialLinks}>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <InstagramIcon />
                        </a>
                        <a href="mailto:hola@osoconhumita.cl" aria-label="Email">
                            <EmailIcon />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function OsoLogoSmall() {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 48 48"
            fill="currentColor"
        >
            <path d="M12 14C12 8.47715 16.4772 4 22 4H26C31.5228 4 36 8.47715 36 14V16H42C44.2091 16 46 17.7909 46 20V28C46 30.2091 44.2091 32 42 32H36V40C36 42.2091 34.2091 44 32 44H16C13.7909 44 12 42.2091 12 40V32H6C3.79086 32 2 30.2091 2 28V20C2 17.7909 3.79086 16 6 16H12V14Z" />
            <circle cx="18" cy="22" r="2.5" fill="var(--volt-lime)" />
            <circle cx="30" cy="22" r="2.5" fill="var(--volt-lime)" />
            <path d="M24 30L21 27H27L24 30Z" fill="var(--alabaster)" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="18" cy="6" r="1" />
        </svg>
    );
}

function EmailIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
        </svg>
    );
}
