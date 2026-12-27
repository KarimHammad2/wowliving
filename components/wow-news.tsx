import Image from 'next/image'
import { WowFooter } from './wow-footer'

const posts = [
  { src: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7178044244442390530', height: 712 },
  { src: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7168256978295717888', height: 536 },
  { src: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7163177691746136064', height: 473 },
] as const

export function WowNews() {
  return (
    <>
      <main className="news-main">
        <section className="news-hero photo-frame">
          <Image
            src="/images/news-hero.jpg"
            alt="Frau mit lockigem Haar im Türrahmen"
            fill
            priority
            sizes="(max-width: 800px) 92vw, 1580px"
          />
        </section>
        <h1>News</h1>
        <div className="news-feed">
          {posts.map((post, index) => (
            <article className="news-card" key={post.src}>
              <iframe
                src={post.src}
                height={post.height}
                width="100%"
                title="Eingebetteter Beitrag"
                allowFullScreen
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </article>
          ))}
        </div>
        <WowFooter />
      </main>
    </>
  )
}
