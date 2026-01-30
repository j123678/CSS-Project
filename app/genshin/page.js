'use client';

/*  
 * Name: Kam Wei Hong   
 * Student ID: S10267265D  
 * Implemented: Full development of the page, including layout, design, and functionality.  
 */

import React from 'react';
import styles from './Games.module.css';

export default function GenshinPage() {
    return (
        <div className={styles.gamePage}>
            {/* Hero Section with Video */}
            <div className={styles.heroSection}>
                <h1 className={styles.gameTitle}>Genshin Impact</h1>
                <iframe
                    className={styles.heroVideo}
                    src="https://www.youtube.com/embed/TAlKhARUcoY?autoplay=1&mute=1"
                    title="Genshin Impact - Incandescent Ode of Resurrection"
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
                <h3 className={styles.reviewTitle}>Genshin Impact Ratings & Reviews</h3>
                <div className={styles.reviewStats}>
                    <div className={styles.reviewItem}>90%<span> Critics Recommend</span></div>
                    <div className={styles.reviewItem}>83<span> Top Critic Average</span></div>
                    <div className={styles.reviewItem}>Strong<span> OpenCritic Rating</span></div>
                </div>
            </div>

            {/* Full Description */}
            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Version 5.3 "Incandescent Ode of Resurrection" is now available!</h2>
                <p>New Characters: Mavuika, Citlali, Lan Yan, Traveler (Pyro)</p>
                <p>New Events: Version Main Event "Springtime Charms," Phased Events "On the Trail of Behemoths," "May Fortune Find You," etc.</p>
                <p>New Gameplay: Repertoire of Myriad Melodies</p>
                <p>New Stories: New Archon Quest, Story Quests, and Tribal Chronicles</p>
                <p>New Weapons: A Thousand Blazing Suns, Starcaller's Watch</p>
                <p>New Outfits: Cherries Snow-Laden, New Year's Cheer</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Massive Open World</h2>
                <p>Climb any mountain, swim across any river, and glide over the world below, taking in the jaw-dropping scenery each step of the way...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Elemental Combat System</h2>
                <p>Harness the seven elements to unleash elemental reactions. Anemo, Electro, Hydro, Pyro, Cryo, Dendro, and Geo interact in all sorts of ways...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Beautiful Visuals & Soothing Soundtrack</h2>
                <p>Feast your eyes on the world around you, with a stunning art style, real-time rendering, and finely tuned character animations delivering you a truly immersive visual experience...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Build Your Dream Team & Journey with Friends</h2>
                <p>Team up with a diverse cast of characters in Teyvat, each with their own unique personalities, stories, and abilities...</p>
            </div>
        </div>
    );
}