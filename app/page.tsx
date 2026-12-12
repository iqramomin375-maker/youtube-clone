"use client";

import { useMemo, useRef, useState } from "react";

const demoVideoUrl =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "Mixes",
  "News",
  "Podcasts",
  "Recently uploaded",
  "Watched",
  "New to you",
];

const videos = [
 {
    title: "A quiet morning in the mountains | slow living",
    channel: "Hana's Journal",
    views: "1.2M views",
    age: "2 days ago",
    duration: "18:42",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
    avatar: "H",
    src:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Building a tiny home in the forest — full tour",
    channel: "Never Too Small",
    views: "842K views",
    age: "1 week ago",
    duration: "24:09",
    thumbnail: "https://media.istockphoto.com/id/1335269094/photo/modern-forest-house.jpg?s=612x612&w=0&k=20&c=4bAN2bVxMkV_vGs6BvegOFv7MmyTWvNDa2xBDQmrnWY=",
    avatar: "N",
    src: "/videos/Tiny House.mp4",
  },
  {
    title: "The most beautiful piano pieces to study to",
    channel: "Quiet Hours",
    views: "3.4M views",
    age: "3 weeks ago",
    duration: "1:02:15",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0amWYeGucKB7dlO19AXuN_aPzvWbpqCkjeuhEbX7Dog&s=10",
    avatar: "Q",
    src:"/videos/Piano.mp4"
  },
  {
    title: "I spent 100 days building a city in Minecraft",
    channel: "Milo",
    views: "928K views",
    age: "5 days ago",
    duration: "38:17",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR9YcoT1ziJnt5oFCHOhthF2KBq7JO6mH-Dzvs4Z9e-ALGQofzGIHhhMJO&s=10",
    avatar: "M",
    src:"/videos/100 Days.mp4"
  },
  {
    title: "Why the ocean is deeper than you think",
    channel: "Curious World",
    views: "2.1M views",
    age: "4 days ago",
    duration: "16:33",
    thumbnail: "https://img.magnific.com/free-photo/turbulent-deep-blue-ocean-water-surface_84443-86913.jpg?semt=ais_hybrid&w=740&q=80",
    avatar: "C",
    src:"/videos/Ocean.mp4"
  },
  {
    title: "Tokyo night walk — Shinjuku in the rain",
    channel: "Somewhere Today",
    views: "516K views",
    age: "1 day ago",
    duration: "32:08",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbur-th-hQMyrFVfKI-JoMG_vHVy8wcPlKVpH0d0F4PiyEv9CksF96Xfng&s=10",
    avatar: "S",
    src:"/videos/Tokyo.mp4"
  },
  {
    title: "Making the perfect bowl of ramen at home",
    channel: "J Kenji López-Alt",
    views: "1.7M views",
    age: "2 weeks ago",
    duration: "21:54",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDmjHBaYh7Tz1QHc6Dz7cpPjaHwMgudzFQn6kaWYiro0aBGr5Kcvblev0&s=10",
    avatar: "J",
    src:"/videos/Ramen Noodles.mp4"
  },
  {
    title: "The tiny desk setup that changed how I work",
    channel: "Alex Builds",
    views: "763K views",
    age: "6 days ago",
    duration: "12:26",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8rg1sa-2L770uw1hqAk65Dtf2wwLYFZLOmzEvXzxHCFLjKykmbVozj3c&s=10inear-gradient(135deg, #92a5bd, #485d77 55%, #263447)",
    avatar: "A",
    src:"/videos/Small Changes.mp4"
  },
  {
    title: "3 hours of cozy cabin ambience and rain",
    channel: "Soft Sounds",
    views: "5.8M views",
    age: "1 month ago",
    duration: "3:00:01",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIlOY14tbfJ8dLW7XsKEpqNHNAYfPyWnIb1INbxU38zJeWALIzOWnAGhnY&s=10",
    avatar: "S",
    src:"/videos/Small Changes.mp4"
  },
];

type Video = (typeof videos)[number];

const navigation = [
  { icon: "⌂", label: "Home" },
  { icon: "◉", label: "Shorts" },
  { icon: "▣", label: "Subscriptions" },
];

function YouTubeLogo() {
  return (
    <a className="brand" href="#" aria-label="YouTube home">
      <span className="brand-mark">
        <span />
      </span>
      <span className="brand-word">YouTube</span>
      <sup>IN</sup>
    </a>
  );
}

function VideoCard({
  video,
  onPlay,
}: {
  video: Video;
  onPlay: (video: Video) => void;
}) {
  return (
    <article className="video-card">
      <button
        className="thumbnail"
        type="button"
        style={{
          backgroundImage: `linear-gradient(0deg, #0005, transparent 55%), url("${video.thumbnail}")`,
        }}
        onClick={() => onPlay(video)}
        aria-label={`Play ${video.title}`}
      >
        <span className="thumb-glow" />
        <span className="duration">{video.duration}</span>
        <span className="play-overlay" aria-hidden="true">
          ▶
        </span>
      </button>

      <div className="video-info">
        <div className="avatar">{video.avatar}</div>

        <div className="video-copy">
          <button className="video-title" onClick={() => onPlay(video)}>
            {video.title}
          </button>

          <div className="channel-name">
            {video.channel}
            <span className="verified">✓</span>
          </div>

          <div className="metadata">
            {video.views} · {video.age}
          </div>
        </div>

        <button className="more-button" aria-label="More video options">
          ⋮
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);

  // Categories are no longer part of each video.
  // The category chips remain visible, but searching only checks title/channel.
  const filteredVideos = useMemo(() => {
    const searchText = query.toLowerCase();

    return videos.filter((video) => {
      const searchableText = `${video.title} ${video.channel}`.toLowerCase();
      return searchableText.includes(searchText);
    });
  }, [query]);

  function skipVideo(seconds: number) {
  const video = playerRef.current;
  if (!video || !Number.isFinite(video.duration)) return;

  const newTime = video.currentTime + seconds;
  video.currentTime = Math.max(0, Math.min(newTime, video.duration));
}

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="top-left">
          <button
            className="icon-button menu-button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <YouTubeLogo />
        </div>

        <form
          className="search-area"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="search-box">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              aria-label="Search videos"
            />

            {query && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <button className="search-submit" aria-label="Search">
              ⌕
            </button>
          </div>

          <button
            type="button"
            className="icon-button voice-button"
            aria-label="Voice search"
          >
            🎙
          </button>
        </form>

        <div className="top-actions">
          <button className="create-button">
            <span>＋</span> Create
          </button>

          <button
            className="icon-button notification-button"
            aria-label="Notifications"
          >
            ♧<i />
          </button>

          <button className="profile-button" aria-label="Account">
            I
          </button>
        </div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? "" : "sidebar-collapsed"}`}>
        <nav>
          {navigation.map((item, index) => (
            <a
              href="#"
              className={`nav-item ${index === 0 ? "active" : ""}`}
              key={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {sidebarOpen && (
          <>
            <div className="sidebar-divider" />

            <a href="#" className="nav-item">
              <span className="nav-icon">◷</span>
              <span>History</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">▤</span>
              <span>Playlists</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">▱</span>
              <span>Your videos</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">◴</span>
              <span>Watch later</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">♡</span>
              <span>Liked videos</span>
            </a>

            <div className="sidebar-divider" />
            <div className="sidebar-heading">Explore</div>

            <a href="#" className="nav-item">
              <span className="nav-icon">♨</span>
              <span>Trending</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">♫</span>
              <span>Music</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">▣</span>
              <span>Gaming</span>
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">▤</span>
              <span>News</span>
            </a>

            <div className="sidebar-divider" />
            <p className="sidebar-footer">
              About · Press · Copyright
              <br />
              Contact us · Creators · Advertise
              <br />
              Terms · Privacy · Policy &amp; Safety
              <br />
              <br />© 2025 Google LLC
            </p>
          </>
        )}
      </aside>

      <section className={`content ${sidebarOpen ? "" : "content-expanded"}`}>
        <div className="category-bar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`category-chip ${
                selectedCategory === category ? "selected" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredVideos.length > 0 ? (
          <div className="video-grid">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.title}
                video={video}
                onPlay={setActiveVideo}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No videos found. Try another search.
          </div>
        )}
      </section>

      {activeVideo && (
        <div
          className="player-backdrop"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <section
            className="player-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="player-header">
              <div className="player-title">{activeVideo.title}</div>

              <button
                className="player-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
              >
                ×
              </button>
            </div>

            <video
            ref={playerRef}
            className="video-player"
            src={activeVideo.src}
            controls
            autoPlay
            playsInline
/>

            <div className="player-actions">
              <span>{activeVideo.channel}</span>
             <div>
            <button type="button" onClick={() => skipVideo(-10)}>
              ↶ 10 sec
            </button>
            <button type="button" onClick={() => skipVideo(10)}>
              10 sec ↷
            </button>
             </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}