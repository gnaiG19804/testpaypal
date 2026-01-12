import React from 'react';
import { Button } from '../Button/Button';

interface HeroProps {
  title: string;
  description: string;
  ctaText: string;
  ctaLink?: string;
  backgroundImage?: string;
  heroImage?: string;
}

export const Hero: React.FC<HeroProps> = ({
  title,
  description,
  ctaText,
  ctaLink = '#',
  backgroundImage,
  heroImage
}) => {
  return (
    <section
      className="hero"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        <p className="hero-description">{description}</p>
        <Button variant="outlined" href={ctaLink}>
          {ctaText}
        </Button>
      </div>

      {heroImage && (
        <div className="hero-image">
          <img src={heroImage} alt="Hero" />
        </div>
      )}
    </section>
  );
};

export default Hero;
