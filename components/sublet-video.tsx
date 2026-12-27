'use client'

import { useState } from 'react'

export function SubletVideo({ poster = '/images/sublet-video.jpg' }: { poster?: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="sublet-video photo-frame">
      {playing ? (
        <iframe
          className="sublet-video-frame"
          src="https://www.youtube.com/embed/DE2qML7VXkc?autoplay=1"
          title="Das professionelle Untermietkonzept im Detail."
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="sublet-video-play" onClick={() => setPlaying(true)}>
          <img src={poster} alt="" />
          <svg
            className="sublet-video-icon"
            viewBox="0 0 86.622 86.622"
            width="96"
            height="96"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M43.311 0a43.311 43.311 0 1 0 43.314 43.311A43.331 43.331 0 0 0 43.311 0Zm-8.662 62.8V23.825l25.986 19.486Z"
            />
          </svg>
          <span className="sublet-video-label">Das professionelle Untermietkonzept im Detail.</span>
        </button>
      )}
    </div>
  )
}
