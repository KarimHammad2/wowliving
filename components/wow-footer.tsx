import Link from 'next/link'
import { footerGroups } from '@/lib/site'
import { FooterMeta } from './footer-meta'
import { SocialIcon } from './hamburger-menu'

function FooterIllustration() {
  return (
    <Link href="/concept" className="footer-illustration" aria-label="Serviced Apartment?">
      <span className="footer-illustration-frame">
        <img src="/images/footer-illustration.jpg" alt="" className="footer-character" />
        <span className="play-button" aria-hidden="true"><span /></span>
      </span>
    </Link>
  )
}

export function WowFooter() {
  return (
    <div className="site-footer">
      <footer className="wow-footer">
        <div className="footer-links">
          {footerGroups.map((group, index) => (
            <div className={`footer-link-group footer-link-group--${index}`} key={group[0][0]}>
              {group.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
            </div>
          ))}
          <div className="footer-social">
            <a href="https://www.linkedin.com/company/wow-living-ag/" aria-label="LinkedIn" target="_blank" rel="nofollow noopener"><SocialIcon type="in" /></a>
            <a href="mailto:mail@wowliving.ch" aria-label="E-Mail"><SocialIcon type="mail" /></a>
            <a href="https://www.youtube.com/channel/UCUTrYP3RVQCM-b74wGOaVVA" aria-label="YouTube" target="_blank" rel="nofollow noopener"><SocialIcon type="youtube" /></a>
            <a href="https://open.spotify.com/user/31smpi6muwirpdupdls2sazm3jdm" aria-label="Spotify" target="_blank" rel="nofollow noopener"><SocialIcon type="spotify" /></a>
          </div>
        </div>
        <div className="footer-cta">
          <h2>Let’s start<br />something<br />great.</h2>
          <Link className="outline-button outline-button--mauve" href="/contact">Hier anfragen</Link>
        </div>
        <FooterIllustration />
      </footer>
      <FooterMeta />
    </div>
  )
}
