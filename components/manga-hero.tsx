import Link from 'next/link';
import { RooftopHeroArt } from '@/components/rooftop-hero-art';

export function MangaHero() {
  return (
    <section className="manga-hero" aria-labelledby="manga-hero-title">
      <RooftopHeroArt />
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
        </div>
    </section>
  );
}
