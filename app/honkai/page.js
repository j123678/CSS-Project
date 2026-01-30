/*  
 * Name: Kam Wei Hong   
 * Student ID: S10267265D  
 * Implemented: Full development of the page, including layout, design, and functionality.  
 */

'use client';

import React from 'react';
import styles from './Games.module.css';

export default function HonkaiPage() {
    return (
        <div className={styles.gamePage}>
            {/* Hero Section with Video */}
            <div className={styles.heroSection}>
                <h1 className={styles.gameTitle}>Honkai: Star Rail</h1>
                <iframe
                    className={styles.heroVideo}
                    src="https://www.youtube.com/embed/u1tkz0Sxa7Q?autoplay=1&mute=1"
                    title="Honkai: Star Rail - Paean of Era Nova"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            {/* Game Ratings & Features */}
            <div className={styles.ratingSection}>
                <h2 className={styles.rating}>⭐ 4.7</h2>
                <div className={styles.features}>
                    <div className={styles.featureItem}>🎨 Character Customization</div>
                    <div className={styles.featureItem}>🐣 Great for Beginners</div>
                    <div className={styles.featureItem}>⏳ Great for Quick Sessions</div>
                    <div className={styles.featureItem}>🌍 Diverse Characters</div>
                    <div className={styles.featureItem}>🎭 Amazing Characters</div>
                    <div className={styles.featureItem}>📢 Highly Recommended</div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className={styles.reviewSection}>
                <h3 className={styles.reviewTitle}>Honkai: Star Rail Ratings & Reviews</h3>
                <div className={styles.reviewStats}>
                    <div className={styles.reviewItem}>90%<span> Critics Recommend</span></div>
                    <div className={styles.reviewItem}>83<span> Top Critic Average</span></div>
                    <div className={styles.reviewItem}>Strong<span> OpenCritic Rating</span></div>
                </div>
            </div>

            {/* Full Description */}
            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Version 3.0 "Paean of Era Nova" Is Now Online!</h2>
                <p>New Characters: The Herta (Erudition: Ice), Aglaea (Remembrance: Lightning)</p>
                <p>Returning Characters: Feixiao (The Hunt: Wind), Jade (Erudition: Quantum), Lingsha (Abundance: Fire), Robin (Harmony: Physical), Boothill (The Hunt: Physical), and Silver Wolf (Nihility: Quantum)</p>
                <p>New Light Cones: "Into the Unreachable Veil (Erudition)," "Time Woven Into Gold (Remembrance)"</p>
                <p>New Stories: Trailblaze Mission "Amphoreus — Heroic Saga of Flame-Chase" and As I've Written</p>
                <p>Version Events: Mem's Gift, Illia Travelogue, Hypogeum Enigma, etc.</p>
                <p>Other Content: New maps, system optimizations, etc.</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Explore Distinct Worlds — Discover the boundless universe filled with wonder</h2>
                <p>3, 2, 1, initiating warp! A space station with Curios sealed away, a foreign planet with an eternal winter, a starship hunting down abominations, the Planet of Festivities nested in sweet dreams...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Riveting RPG Experience — A best-in-class immersive adventure beyond the stars</h2>
                <p>Embark on a galactic adventure where you shape the story. Our cutting-edge engine renders high-quality cinematics in real-time...</p>
            </div>
        </div>
    );
}