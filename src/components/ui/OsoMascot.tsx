"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./OsoMascot.module.css";

interface OsoMascotProps {
    /** Current state of the mascot */
    state?: "idle" | "peek" | "shy" | "happy" | "thinking" | "wink";
    /** Size of the mascot */
    size?: "small" | "medium" | "large";
    /** Position on screen */
    position?: "bottom-left" | "bottom-right" | "inline";
    /** Whether to show the mascot */
    visible?: boolean;
    /** Custom className */
    className?: string;
}

/**
 * OsoMascot - Animated bear mascot that reacts to user interactions
 * 
 * Usage:
 * - In forms: shows "shy" state when user types passwords
 * - On success: shows "happy" state
 * - On loading: shows "thinking" state
 * - Default: shows "idle" or "peek" state
 */
export default function OsoMascot({
    state = "idle",
    size = "medium",
    position = "inline",
    visible = true,
    className = ""
}: OsoMascotProps) {
    const [currentState, setCurrentState] = useState(state);

    useEffect(() => {
        setCurrentState(state);
    }, [state]);

    const sizeClasses = {
        small: styles.small,
        medium: styles.medium,
        large: styles.large
    };

    const positionClasses = {
        "bottom-left": styles.bottomLeft,
        "bottom-right": styles.bottomRight,
        "inline": styles.inline
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className={`${styles.mascot} ${sizeClasses[size]} ${positionClasses[position]} ${className}`}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                    <div className={styles.osoContainer}>
                        {/* Bear Face */}
                        <svg
                            viewBox="0 0 100 100"
                            className={styles.osoSvg}
                            aria-label="Oso mascota"
                        >
                            {/* Ears */}
                            <circle cx="20" cy="20" r="15" className={styles.ear} />
                            <circle cx="80" cy="20" r="15" className={styles.ear} />
                            <circle cx="20" cy="20" r="8" className={styles.earInner} />
                            <circle cx="80" cy="20" r="8" className={styles.earInner} />

                            {/* Head */}
                            <circle cx="50" cy="55" r="40" className={styles.head} />

                            {/* Snout */}
                            <ellipse cx="50" cy="65" rx="18" ry="14" className={styles.snout} />

                            {/* Nose */}
                            <ellipse cx="50" cy="60" rx="6" ry="4" className={styles.nose} />

                            {/* Eyes */}
                            <g className={`${styles.eyes} ${styles[currentState + "Eyes"]}`}>
                                {currentState === "shy" ? (
                                    <>
                                        {/* Paws covering eyes */}
                                        <motion.ellipse
                                            cx="35" cy="45" rx="14" ry="10"
                                            className={styles.paw}
                                            initial={{ y: -30, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                        />
                                        <motion.ellipse
                                            cx="65" cy="45" rx="14" ry="10"
                                            className={styles.paw}
                                            initial={{ y: -30, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.05 }}
                                        />
                                        {/* Paw pads */}
                                        <circle cx="30" cy="43" r="2.5" className={styles.pawPad} />
                                        <circle cx="35" cy="41" r="2.5" className={styles.pawPad} />
                                        <circle cx="40" cy="43" r="2.5" className={styles.pawPad} />
                                        <circle cx="60" cy="43" r="2.5" className={styles.pawPad} />
                                        <circle cx="65" cy="41" r="2.5" className={styles.pawPad} />
                                        <circle cx="70" cy="43" r="2.5" className={styles.pawPad} />
                                    </>
                                ) : currentState === "wink" ? (
                                    <>
                                        {/* Left eye open */}
                                        <circle cx="35" cy="45" r="5" className={styles.eyeBall} />
                                        <circle cx="36" cy="44" r="2" className={styles.eyePupil} />
                                        <circle cx="37" cy="43" r="1" className={styles.eyeShine} />
                                        {/* Right eye winking */}
                                        <motion.path
                                            d="M 60 45 Q 65 42, 70 45"
                                            className={styles.eyeWink}
                                            strokeWidth="3"
                                            fill="none"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                        />
                                    </>
                                ) : currentState === "happy" ? (
                                    <>
                                        {/* Happy closed eyes (arcs) */}
                                        <motion.path
                                            d="M 28 45 Q 35 38, 42 45"
                                            className={styles.eyeHappy}
                                            strokeWidth="3"
                                            fill="none"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                        />
                                        <motion.path
                                            d="M 58 45 Q 65 38, 72 45"
                                            className={styles.eyeHappy}
                                            strokeWidth="3"
                                            fill="none"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                        />
                                    </>
                                ) : (
                                    <>
                                        {/* Normal eyes */}
                                        <circle cx="35" cy="45" r="5" className={styles.eyeBall} />
                                        <circle cx="65" cy="45" r="5" className={styles.eyeBall} />
                                        <motion.circle
                                            cx="36" cy="44" r="2"
                                            className={styles.eyePupil}
                                            animate={currentState === "thinking" ? { cx: [36, 38, 34, 36] } : {}}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                        <motion.circle
                                            cx="66" cy="44" r="2"
                                            className={styles.eyePupil}
                                            animate={currentState === "thinking" ? { cx: [66, 68, 64, 66] } : {}}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                        <circle cx="37" cy="43" r="1" className={styles.eyeShine} />
                                        <circle cx="67" cy="43" r="1" className={styles.eyeShine} />
                                    </>
                                )}
                            </g>

                            {/* Mouth */}
                            <g className={styles.mouth}>
                                {currentState === "happy" ? (
                                    <motion.path
                                        d="M 40 72 Q 50 82, 60 72"
                                        className={styles.mouthSmile}
                                        strokeWidth="2.5"
                                        fill="none"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                    />
                                ) : (
                                    <path
                                        d="M 45 70 Q 50 74, 55 70"
                                        className={styles.mouthNormal}
                                        strokeWidth="2"
                                        fill="none"
                                    />
                                )}
                            </g>

                            {/* Blush (only on happy/shy) */}
                            {(currentState === "happy" || currentState === "shy") && (
                                <>
                                    <motion.circle
                                        cx="22" cy="55" r="6"
                                        className={styles.blush}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 0.6 }}
                                    />
                                    <motion.circle
                                        cx="78" cy="55" r="6"
                                        className={styles.blush}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 0.6 }}
                                    />
                                </>
                            )}

                            {/* Bowtie / Humita */}
                            <g className={styles.bowtie}>
                                <path
                                    d="M 35 92 L 50 88 L 65 92 L 50 96 Z"
                                    className={styles.bowtieLeft}
                                />
                                <circle cx="50" cy="92" r="4" className={styles.bowtieKnot} />
                            </g>
                        </svg>

                        {/* Thinking bubbles */}
                        {currentState === "thinking" && (
                            <div className={styles.thinkingBubbles}>
                                <motion.span
                                    className={styles.bubble}
                                    animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                                />
                                <motion.span
                                    className={styles.bubble}
                                    animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                                />
                                <motion.span
                                    className={styles.bubble}
                                    animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                                />
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

/**
 * Hook to control mascot state based on form interactions
 */
export function useMascotState() {
    const [state, setState] = useState<OsoMascotProps["state"]>("idle");

    const setShyMode = () => setState("shy");
    const setHappyMode = () => setState("happy");
    const setThinkingMode = () => setState("thinking");
    const setIdleMode = () => setState("idle");
    const setWinkMode = () => setState("wink");
    const setPeekMode = () => setState("peek");

    return {
        state,
        setShyMode,
        setHappyMode,
        setThinkingMode,
        setIdleMode,
        setWinkMode,
        setPeekMode
    };
}
