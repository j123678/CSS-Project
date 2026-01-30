
'use client';
/*  
 * Name: Kam Wei Hong   
 * Student ID: S10267265D  
 * Implemented: Full development of the page, including layout, design, and functionality.  
 */
import React, { useState, useEffect } from 'react';
import styles from './news.module.css';

const allNews = [
    {
        title: 'Honkai Impact 3rd Launching v8.0 [In Search of the Sun] on JAN 9',
        date: '01/03/2025',
        category: 'Honkai Impact 3rd',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127189/ed2fd06b4591f422d6e39d94fa58aa61_4810106409532351555.jpg',
        link: 'https://www.hoyoverse.com/en-us/news/127758',
    },
    {
        title: "Genshin Impact Version 5.3: Stand with Mavuika to Fight for Natlan's Fate",
        date: '01/01/2025',
        category: 'Genshin Impact',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127049/f6dfee9a74478eccbe59c547277241df_9046600959592478924.jpeg',
        link: 'https://www.hoyoverse.com/en-us/news/127049',
    },
    {
        title: 'Honkai Impact 3rd Launching v7.9 [Stars Derailed] on 11/22/2024',
        date: '11/22/2024',
        category: 'Honkai Impact 3rd',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127975/1bcece814845489984e3db8c26d6df3c_868056829039116077.jpeg',
        link: 'https://www.hoyoverse.com/en-us/news/127975',
    },
    {
        title: 'Genshin Impact Version 5.2: Enhanced Aerial Abilities in Natlan – Coming November 20',
        date: '11/20/2024',
        category: 'Genshin Impact',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127956/37eb5895e55d9989a8972a657c0381e5_5505824483415917655.png',
        link: 'https://www.hoyoverse.com/en-us/news/127956',
    },
    {
        title: 'Honkai Star Rail Version 3.0 "Paean of Era Nova" Unveiled',
        date: '01/15/2025',
        category: 'Honkai Star Rail',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127581/79cf061153da18045080d6d70c9881d3_3648262721905787834.jpg',
        link: 'https://www.hoyoverse.com/en-us/news/127581',
    },
    {
        title: 'Zenless Zone Zero Version 1.5 "Astra-nomical Moment" to Present A Spectacular Yet Embattled Concert on January 22',
        date: '01/10/2025',
        category: 'Zenless Zone Zero',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/127289/286aa162c198eed9d635cc708ff90d28_5179257637260302661.png',
        link: 'https://www.hoyoverse.com/en-us/news/127289',
    },
    {
        title: 'Zenless Zone Zero Version 1.4 "A Storm of Falling Stars" to Unveil Culminating Chapter Alongside Legendary Void Hunter on December 18',
        date: '12/06/2024',
        category: 'Zenless Zone Zero',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/125757/0b5e7c4b4f9e32ab013539089a26596f_1304459072855055879.jpg',
        link: 'https://www.hoyoverse.com/en-us/news/125757',
    },
    {
        title: 'Honkai Star Rail Version 2.7 – "A New Venture on the Eighth Dawn" Unveiled',
        date: '12/04/2024',
        category: 'Honkai Star Rail',
        image: 'https://fastcdn.hoyoverse.com/content-v2/plat/126635/d0e3992154d8cdd53b13d50fc3824f28_6013917909287781826.jpg',
        link: 'https://www.hoyoverse.com/en-us/news/126635',
    },
];

export default function NewsPage() {
    const [visibleCount, setVisibleCount] = useState(6);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) return null;

    const loadMore = () => {
        setVisibleCount((prevCount) => prevCount + 6);
    };

    return (
        <div className={styles.newsPage}>
            <h1 className={styles.newsHeader}>News</h1>
            <div className={styles.newsGrid}>
                {allNews.slice(0, visibleCount).map((item, index) => (
                    <a key={index} href={item.link} className={styles.newsItem}>
                        <img src={item.image} alt={item.title} className={styles.newsImage} />
                        <div className={styles.newsContent}>
                            <p className={styles.newsCategory}>{item.category}</p>
                            <p className={styles.newsDate}>{item.date}</p>
                            <h2 className={styles.newsTitle}>{item.title}</h2>
                        </div>
                    </a>    
                ))}
            </div>
            {visibleCount < allNews.length && (
                <button onClick={loadMore} className={styles.loadMoreButton}>
                    More
                </button>
            )}
        </div>
    );
}