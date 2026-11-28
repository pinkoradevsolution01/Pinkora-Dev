import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { PageHero } from '@/components/page-hero';

export const metadata: Metadata = {
  title: 'Start a Project',
  alternates: { canonical: '/get-in-touch' },
  description: 'Contact JVerse to discuss a website, software system, or digital workflow.',
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Start a Project"
        title="Let&apos;s build the next chapter."
        description="Tell us about the system, product, or workflow you want to improve."
      />
      <section className="next-section next-container next-contact-layout">
        <div id="send-message" className="next-form-card" tabIndex={-1}>
          <span className="next-eyebrow">Send a message</span>
          <h2>Start with the challenge.</h2>
          <ContactForm />
        </div>
        <aside className="next-contact-aside">
          <div>
            <span className="next-eyebrow">JVerse</span>
            <h2>Built with clarity and care.</h2>
            <p>We create digital systems that support people and strengthen the work behind the business.</p>
          </div>
          <div>
            <h3>Email</h3>
            <a href="mailto:jaybe.gubot01@gmail.com">jaybe.gubot01@gmail.com</a>
          </div>
          <div>
            <h3>Social</h3>
            <p>Facebook · YouTube · LinkedIn</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
