import Image from 'next/image';
export function RooftopHeroArt() {
  return (
    <figure className="manga-rooftop" aria-label="Shadowed rooftop sentinel overlooking a city at night">
      <Image className="manga-rooftop-base" src="/images/ember-lit-rooftop-sentinel.png" alt="A shadowed character in a long coat overlooking a dark city" fill priority sizes="100vw" />
      <span className="manga-rooftop-fog" aria-hidden="true" />
      <span className="manga-rooftop-particles" aria-hidden="true" />
    </figure>
  );
}
