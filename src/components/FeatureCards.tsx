import React from 'react';

const features = [
  {
    title: 'Hook Intro',
    description: '1–3s retention bait, generated before the clip',
  },
  {
    title: 'Story Compression',
    description: 'Setup → Conflict → Payoff (no dead air)',
  },
  {
    title: 'One-click translation',
    description: 'English, French, Arabic with styled captions',
  },
];

const FeatureCards: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="feature-cards-grid">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="p-6 rounded-xl border border-white/10 bg-brand-mid/50 hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-brand-secondary">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
