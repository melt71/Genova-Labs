import React from 'react';
import newsData from '../data/newsroom.json';
import './newsroom.css';
import Button from "./Button1.jsx"

const Newsroom = () => {
    return (
        <section id="newsroom" className="newsroom-section">
            <div className="newsroom-container">
                <div className="newsroom-header">
                    <h2 className="newsroom-title">Latest News</h2>
                    <Button variant="primary" size="large"/>
                </div>

                <div className="newsroom-grid">
                    {newsData.map((item) => (
                        <article
                            key={item.id}
                            className="newsroom-article"
                            style={{ backgroundColor: item.bgColor, color: item.textColor }}
                        >
                            <div className="newsroom-date">{item.date}</div>
                            <h3 className="newsroom-article-title">
                                <a href={item.slug} className="newsroom-article-link">
                                    {item.title}
                                </a>
                            </h3>
                            <p className="newsroom-excerpt">{item.excerpt}</p>
                            <a href={item.slug} className="newsroom-read-more">
                                Read article <span className="newsroom-arrow">&rarr;</span>
                            </a>
                        </article>
                    ))}
                </div>

                <div className="newsroom-mobile-footer">
                    <a href="#" className="newsroom-view-all">
                        View all news &rarr;
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Newsroom;