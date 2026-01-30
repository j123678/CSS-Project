
'use client';

import React, { useState, useEffect } from 'react';
import styles from './videos.module.css';
/*
* Name: Kam Wei Hong
*Student ID : S10267265D
* Implemented : Full development of the page , including layout, design and functionality.
*/
const sections = {
    Guides: ['UCct3jIYx7VOOPCv0T_ZyD7g', 'UCgo5pn2U8qbl_WYXU8Q6f0w'],
    'Genshin Impact Official': ['UCcum1rCJ5GJeQ_xv0xrohqg'],
    'Honkai: Star Rail Official': ['UCrzCIt5o0X88G9bCdrdbv6g'],
    'Zenless Zone Zero Official': ['UCt09C9DPSuOGpHoitbcyCIQ'],
};

export default function VideosPage() {
    const [videos, setVideos] = useState({});
    const [loadedVideos, setLoadedVideos] = useState({});

    useEffect(() => {
        const fetchVideos = async () => {
            let fetchedVideos = {};
            for (const section in sections) {
                fetchedVideos[section] = [];
                for (const channel of sections[section]) {
                    try {
                        const response = await fetch(`/api/videos?channelId=${channel}`);
                        const data = await response.json();
                        if (data.items) {
                            fetchedVideos[section] = [...fetchedVideos[section], ...data.items];
                        }
                    } catch (error) {
                        console.error(`Failed to fetch videos for ${section}:`, error);
                    }
                }
            }
            setVideos(fetchedVideos);

            // Initialize with 6 videos per section
            let initialLoad = {};
            for (const section in fetchedVideos) {
                initialLoad[section] = fetchedVideos[section].slice(0, 6);
            }
            setLoadedVideos(initialLoad);
        };
        fetchVideos();
    }, []);

    const loadMore = (section) => {
        setLoadedVideos((prev) => ({
            ...prev,
            [section]: videos[section].slice(0, prev[section].length + 6),
        }));
    };

    return (
        <div className={styles.videoPage}>
            <h1 className={styles.videoHeader}>Latest Videos</h1>
            {Object.keys(loadedVideos).map((section) => (
                <div key={section} className={styles.videoSection}>
                    <h2 className={styles.videoTitle}>{section}</h2>
                    <div className={styles.videoGrid}>
                        {loadedVideos[section].map((video) => (
                            <a key={video.id.videoId} href={`https://www.youtube.com/watch?v=${video.id.videoId}`} target="_blank" rel="noopener noreferrer" className={styles.videoItem}>
                                <img src={video.snippet.thumbnails.medium.url} alt={video.snippet.title} className={styles.videoThumbnail} />
                                <p className={styles.videoTitle}>{video.snippet.title}</p>
                            </a>
                        ))}
                    </div>
                    {loadedVideos[section].length < videos[section]?.length && (
                        <button className={styles.moreButton} onClick={() => loadMore(section)}>More</button>
                    )}
                </div>
            ))}
        </div>
    );
}
