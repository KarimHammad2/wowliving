'use client'

import { useState } from 'react'

export function SubletVideo() {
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
          <img src="/images/sublet-video.jpg" alt="" />
          <span className="sublet-video-icon" aria-hidden="true">
            <span />
          </span>
          <span className="sublet-video-label">Das professionelle Untermietkonzept im Detail.</span>
        </button>
      )}
    </div>
  )
}
