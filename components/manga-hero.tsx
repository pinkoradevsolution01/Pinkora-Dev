import Link from 'next/link';
import { HeroEmblem } from '@/components/hero-emblem';

export function MangaHero() {
  return (
    <section className="manga-hero" aria-labelledby="manga-hero-title">
      <div className="next-container manga-hero-grid">
        <div className="manga-hero-copy">
          <p className="manga-kicker">JVerse // Build the next chapter</p>
          <h1 id="manga-hero-title">Every system starts with an idea.</h1>
          <p className="manga-hero-intro">I&apos;m Jay-Be Gubot. I build web, mobile, and AI applications that turn real-world problems into useful digital experiences.</p>
          <div className="manga-hero-actions">
            <Link href="/portfolio" className="manga-button manga-button-primary">Explore My Work</Link>
            <Link href="/get-in-touch" className="manga-button manga-button-secondary">Start a Project</Link>
          </div>
          <p className="manga-hero-note">Founder of JVerse · Full-Stack Developer &amp; Innovator</p>
        </div>

        <figure className="manga-workstation" aria-label="Illustration of a JVerse developer workstation">
          <div className="manga-workstation-grid" aria-hidden="true" />
          <div className="manga-screen manga-screen-main" aria-hidden="true">
            <span>JV_OS // BUILD</span><i /><i /><i /><b>ship()</b>
          </div>
          <div className="manga-screen manga-screen-side" aria-hidden="true"><span>STATUS</span><strong>ONLINE</strong></div>
          <div className="manga-desk" aria-hidden="true" />
          <div className="manga-keyboard" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <span className="manga-speech-chip" aria-hidden="true">IDEA // BUILD</span>
          <HeroEmblem />
          <figcaption>JVerse AI workspace // layered emblem</figcaption>
        </figure>
      </div>
    </section>
  );
}
