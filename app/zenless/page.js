/*  
 * Name: Kam Wei Hong   
 * Student ID: S10267265D  
 * Implemented: Full development of the page, including layout, design, and functionality.  
 */
'use client';

import React from 'react';
import styles from './Games.module.css';

export default function ZenlessPage() {
    return (
        <div className={styles.gamePage}>
            {/* Hero Section with Video */}
            <div className={styles.heroSection}>
                <h1 className={styles.gameTitle}>Zenless Zone Zero</h1>
                <iframe
                    className={styles.heroVideo}
                    src="https://www.youtube.com/embed/KGOynaQoofc?autoplay=1&mute=1"
                    title="Zenless Zone Zero - Astra-nomical Moment"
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
                <h3 className={styles.reviewTitle}>Zenless Zone Zero Ratings & Reviews</h3>
                <div className={styles.reviewStats}>
                    <div className={styles.reviewItem}>90%<span> Critics Recommend</span></div>
                    <div className={styles.reviewItem}>83<span> Top Critic Average</span></div>
                    <div className={styles.reviewItem}>Strong<span> OpenCritic Rating</span></div>
                </div>
            </div>

            {/* Full Description */}
            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Version 1.5 "Astra-nomical Moment" Out Now!</h2>
                <p>All-New Characters: Astra Yao & Evelyn</p>
                <p>Returning Characters: Ellen & Qingyi</p>
                <p>All-New Bangboo: Snap</p>
                <p>All-New Stories: Special Episode "Astra-nomical Moment" and Ellen's Agent Story</p>
                <p>New Area: Starloop Tower</p>
                <p>Please see in-game announcements for further details.</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Welcome to New Eridu — Where Humanity Rises Anew!</h2>
                <p>Don't go into Hollows. I know, I know, there are Ether resources in the Hollows, bizarre creations, even ruins of the old civilization — all invaluable treasures. But don't forget about the spatial disorder, the monsters, and mutants running rampant...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Dual Identities, a Singular Experience</h2>
                <p>In the near future, a mysterious natural disaster known as "Hollows" has occurred. A new kind of city has emerged in this disaster-ridden world — New Eridu...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Build Your Squad and Fight Fast-Paced Battles</h2>
                <p>Zenless Zone Zero is an all-new 3D action game from HoYoverse, here to provide a thrilling combat experience...</p>
            </div>

            <div className={styles.gameContent}>
                <h2 className={styles.sectionTitle}>Immerse Yourself in the Unique Style and Music</h2>
                <p>Zenless Zone Zero has a unique visual style and design. With its carefully crafted character expressions and fluid movements, you'll easily feel immersed in the fascinating world...</p>
            </div>
        </div>
       );
}