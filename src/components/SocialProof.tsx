import React from 'react';

const SocialProof: React.FC = () => {
  return (
    <section className="py-12 px-4" data-testid="social-proof">
      <blockquote className="max-w-2xl mx-auto text-center">
        <p className="text-lg italic text-brand-secondary">
          I clipped a 2-hour podcast at 2am. Woke up to 230k views on a Short I didn't even edit.
        </p>
        <footer className="mt-4">
          <p className="text-sm text-brand-muted">— Early tester</p>
        </footer>
      </blockquote>
    </section>
  );
};

export default SocialProof;
