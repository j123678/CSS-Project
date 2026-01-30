/* Done By: Student ID: S10267388H 
   Student Name: Joel Tan 
   Implemented: Full development of the page, including layout, design, and functionality. 
*/

// Import the CSS module for styling
import styles from './page.module.css';

// Define the main homepage component
export default function Home() {
  return (
    <div className={styles.hero}> {/* Main hero section containing the welcome message */}
      
      {/* Title Section */}
      <section>
        <h1>Welcome to HuYaverse Games Hub</h1>
      </section>

      {/* Featured Games Section */}
      <section className={styles.featuredGames}>
        <h2>Featured Games</h2>
        
        {/* Grid layout for game cards */}
        <div className={styles.gamesGrid}>

          {/* Honkai Star Rail Card */}
          <div className={styles.gameCard}>
            <img
              src="/images/Honkai.jpg"
              alt="Honkai Star Rail"
              className={styles.gameImage}
            />
            <div className={styles.gameInfo}>
              <h3>Honkai Star Rail</h3> {/* Game title */}
              <p>Outerworld / Turn-based Adventure</p> {/* Short description */}
              <a href="/honkai" className={styles.learnMore}>
                Learn More {/* Button linking to the game's page */}
              </a>
            </div>
          </div>

          {/* Genshin Impact Card */}
          <div className={styles.gameCard}>
            <img
              src="/images/Genshin.jpg"
              alt="Genshin Impact"
              className={styles.gameImage}
            />
            <div className={styles.gameInfo}>
              <h3>Genshin Impact</h3> {/* Game title */}
              <p>Open-World Adventure</p> {/* Short description */}
              <a href="/genshin" className={styles.learnMore}>
                Learn More {/* Button linking to the game's page */}
              </a>
            </div>
          </div>

          {/* Zenless Zone Zero Card */}
          <div className={styles.gameCard}>
            <img
              src="/images/Zenless.jpg"
              alt="Zenless Zone Zero"
              className={styles.gameImage}
            />
            <div className={styles.gameInfo}>
              <h3>Zenless Zone Zero</h3> {/* Game title */}
              <p>Fighting Game / Adventure</p> {/* Short description */}
              <a href="/zenless" className={styles.learnMore}>
                Learn More {/* Button linking to the game's page */}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
