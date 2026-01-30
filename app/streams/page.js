/* Done By: Student ID: S10267388H 
   Student Name: Joel Tan 
   Implemented: Full development of the page, including layout, design, and functionality. 
*/

"use client"; // Ensures client-side rendering

import { useState, useEffect } from "react";
import styles from "./Streams.module.css";
import { getLiveStreams } from "@/utils/twitch"; // Import API function to fetch Twitch live streams

export default function Streams() {
  // State to store fetched streams
  const [streams, setStreams] = useState([]);

  // State to handle sorting (Default: High to Low viewers)
  const [sortOption, setSortOption] = useState("high_to_low");

  // State to track loading status
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      // Fetches live streams for specified games
      const liveStreams = await getLiveStreams(["Honkai: Star Rail", "Genshin Impact", "Zenless Zone Zero"]);

      // Updates the state with fetched streams
      setStreams(liveStreams);

      // Marks loading as complete
      setLoading(false);
    }
    fetchData(); // Calls the function when component mounts
  }, []);

  // Sorting function for streams
  function sortStreams(streams, option) {
    if (option === "high_to_low") {
      return [...streams].sort((a, b) => b.viewer_count - a.viewer_count); // Sorts from highest to lowest viewers
    } else if (option === "low_to_high") {
      return [...streams].sort((a, b) => a.viewer_count - b.viewer_count); // Sorts from lowest to highest viewers
    } else if (option === "recently_started") {
      return [...streams].sort((a, b) => new Date(b.started_at) - new Date(a.started_at)); // Sorts by most recent start time
    }
    return streams;
  }

  // Gets the sorted streams based on selected sorting option
  const sortedStreams = sortStreams(streams, sortOption);

  return (
    <div className={styles.streamsPage}>
      {/* Page Title */}
      <h1 className={styles.pageHeader}>Live Streams</h1>

      {/* Show loading indicator while fetching streams */}
      {loading ? <p className={styles.loadingText}>Fetching live streams...</p> : null}

      {/* Sorting Dropdown for user to choose sorting method */}
      <div className={styles.sortContainer}>
        <label htmlFor="sort">Sort by: </label>
        <select
          id="sort"
          className={styles.sortDropdown}
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="high_to_low">Viewers (High to Low)</option>
          <option value="low_to_high">Viewers (Low to High)</option>
          <option value="recently_started">Recently Started</option>
        </select>
      </div>

      {/* Streams Grid - Displays Twitch live streams */}
      <div className={styles.streamsGrid}>
        {sortedStreams.map((stream) => (
          <a
            key={stream.id} // Each stream needs a unique key
            href={`https://twitch.tv/${stream.user_name}`} // Link to Twitch stream
            target="_blank"
            rel="noopener noreferrer"
            className={styles.streamCard} // Styled component for stream card
          >
            <div className={styles.streamThumbnail}>
              <img 
                src={stream.thumbnail_url.replace("{width}", "320").replace("{height}", "180")} 
                alt={stream.user_name} 
              />
              {/* "LIVE" Badge Overlay on Thumbnail */}
              <span className={styles.liveBadge}>LIVE</span>
            </div>
            <div className={styles.streamInfo}>
              {/* Streamer Name */}
              <p className={styles.streamerName}>{stream.user_name}</p>

              {/* Game Name */}
              <p className={styles.streamGame}>{stream.game_name}</p>

              {/* Viewer Count */}
              <p className={styles.streamViewers}>{stream.viewer_count} viewers</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
