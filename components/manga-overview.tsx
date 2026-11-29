import Image from 'next/image';
import Link from 'next/link';
import { ResumeDownloadButton } from '@/components/resume-download-button';
import { FeedbackSection } from '@/components/feedback-section';
import { InnovationOverview } from '@/components/innovation-overview';
import { MangaHero } from '@/components/manga-hero';
import { MangaReveal } from '@/components/manga-motion';
import { SummoningSection } from '@/components/summoning-section';

const developerPanels = [
  { title: 'The builder', text: 'Jay-Be Gubot builds practical systems that connect real operations with modern software.' },
  { title: 'The problem solver', text: 'From point-of-sale and monitoring tools to education and AI workspaces, each project starts with the people using it.' },
  { title: 'The next chapter', text: 'JVerse is the space where ideas become useful web, mobile, and AI experiences that can keep growing.' },
];

const projects = [
  { chapter: 'Chapter 01', name: 'JVerse AI', status: 'Current implementation', purpose: 'A local-first AI workspace with a secure web experience and a trusted Windows desktop assistant.', role: 'Founder · full-stack product development', tech: ['Next.js', 'Supabase', 'FastAPI', 'Electron'], image: '/images/jverse-ai.png', alt: 'JVerse AI neon JV monogram', href: '/portfolio#jverse-ai' },
  { chapter: 'Chapter 02', name: 'Smart Monitoring System', status: 'Client system', purpose: 'A connected business workspace for retail operations, inventory, reporting, and monitoring.', role: 'Founder · cross-platform system development', tech: ['Flutter', 'Node.js', 'MySQL', 'SQLite'], image: '/images/smart-monitoring-system.png', alt: 'Smart Monitoring System logo', href: '/portfolio#smart-monitoring-system' },
  { chapter: 'Chapter 03', name: 'EduKonekta', status: 'Architecture foundation', purpose: 'A multi-tenant education platform built around clear domain boundaries and school-scoped data.', role: 'Full-stack architecture and product development', tech: ['Next.js', 'NestJS', 'PostgreSQL', 'PWA'], image: '/images/edukonekta.png', alt: 'EduKonekta logo', href: '/portfolio#edukonekta' },
  { chapter: 'Chapter 04', name: 'AuraLink', status: 'Product concept', purpose: 'A private reflection app for noticing patterns and choosing a calm, supportive next step.', role: 'Product concept and web experience', tech: ['PWA', 'Supabase', 'Local-first', 'Voice'], image: '/images/auralink.png', alt: 'AuraLink logo', href: '/portfolio#auralink' },
];

const craftPanels = [
  { title: 'Web systems', text: 'Next.js, React, TypeScript, and Supabase shape JVerse AI and this portfolio into secure, responsive web experiences.', projects: 'JVerse AI · JVerse Portfolio' },
  { title: 'Cross-platform products', text: 'Flutter, Dart, local storage, Node.js, and MySQL support practical business workflows across platforms.', projects: 'Smart Monitoring System' },
  { title: 'Platform foundations', text: 'Tenant context, modular APIs, PostgreSQL, and PWA architecture create room for reliable education technology.', projects: 'EduKonekta' },
];

export function MangaOverview() {
  return (
    <main className="manga-home">
      <MangaHero />
      <SummoningSection />

      <section className="manga-section next-container" aria-labelledby="developer-title">
        <div className="manga-section-heading"><p className="manga-kicker">01 // The developer</p><h2 id="developer-title">Built from real work, not empty hype.</h2></div>
        <MangaReveal className="manga-developer-layout">
          <div className="manga-portrait-with-resume"><div className="manga-portrait-panel"><Image src="/images/jaybe-main-cutout-hq.png" alt="Jay-Be Gubot" fill sizes="(max-width: 860px) 100vw, 38vw" priority /><span>JAY-BE GUBOT // FOUNDER</span></div><ResumeDownloadButton /></div>
          <div className="manga-panel-stack">{developerPanels.map((panel, index) => <article className="manga-story-panel" key={panel.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{panel.title}</h3><p>{panel.text}</p></div></article>)}</div>
        </MangaReveal>
      </section>

      <section className="manga-section next-container" aria-labelledby="creations-title">
        <div className="manga-section-heading"><p className="manga-kicker">02 // The creations</p><h2 id="creations-title">Stories built for the real world.</h2><p>Featured work is marked clearly by its current stage. Identity artwork is shown where a public product screenshot is not available.</p></div>
        <div className="manga-project-grid">
          {projects.map((project, index) => <MangaReveal key={project.name} delay={index * 0.04}><article className={`manga-project-cover manga-project-${project.name.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="manga-project-art"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 25vw" /><span>Project identity artwork</span></div>
            <div className="manga-project-body"><div className="manga-project-meta"><span>{project.chapter}</span><strong>{project.status}</strong></div><h3>{project.name}</h3><p>{project.purpose}</p><dl><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Stack</dt><dd>{project.tech.join(' · ')}</dd></div></dl><div className="manga-project-links"><Link href={project.href}>View case study</Link><Link href="/get-in-touch">Ask about this project</Link></div></div>
          </article></MangaReveal>)}
        </div>
        <div className="manga-section-action"><Link href="/portfolio" className="manga-button manga-button-secondary">Open all work</Link></div>
      </section>

      <section className="manga-section next-container" aria-labelledby="craft-title">
        <div className="manga-section-heading"><p className="manga-kicker">03 // The craft</p><h2 id="craft-title">Tools follow the story.</h2><p>The stack changes with the problem. These are the development foundations connected to the work already in JVerse.</p></div>
        <div className="manga-craft-grid">{craftPanels.map((craft, index) => <MangaReveal key={craft.title} delay={index * 0.05}><article className="manga-craft-panel"><h3>{craft.title}</h3><p>{craft.text}</p><span>{craft.projects}</span></article></MangaReveal>)}</div>
        <div className="manga-section-action"><Link href="/who-am-i" className="manga-text-link">See the full developer profile</Link></div>
      </section>

      <section className="manga-section manga-community-section" aria-labelledby="community-title">
        <div className="next-container"><div className="manga-section-heading"><p className="manga-kicker">04 // The community</p><h2 id="community-title">Ideas improve when people contribute.</h2><p>Explore real-world innovation challenges, see the community leaderboard, and read genuine JVerse feedback.</p></div></div>
        <InnovationOverview />
        <FeedbackSection eyebrow="Community voices" title="Feedback from the JVerse community." description="Signed-in members can share feedback. Everyone can read the perspectives that have been submitted." />
      </section>

      <MangaReveal className="manga-next-chapter-reveal">
      <section className="manga-next-chapter next-container manga-draw-border" aria-labelledby="next-chapter-title">
        <p className="manga-kicker">05 // The next chapter</p><h2 id="next-chapter-title">Let&apos;s build the next chapter.</h2><p>Have a workflow, product, or idea that needs a clearer digital path? Start with the challenge.</p><Link href="/get-in-touch#send-message" className="manga-button manga-button-primary">Start a Project</Link>
      </section>
      </MangaReveal>
    </main>
  );
}
