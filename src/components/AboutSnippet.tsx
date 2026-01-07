import React from 'react';
import Link from 'next/link';

const AboutSnippet: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-serif text-primary mb-4">Welcome to DDIS</h2>
          <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Doon Defence International School is an English Medium, Co-Educational Sr. Secondary institution (up to Class 12). The school believes that education is a continuous, life-long journey that must be built on a strong foundation. In addition to academic excellence, we offer extensive extra-curricular and career-oriented training.
          </p>
          <div className="mt-8">
            <Link href="/about" className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSnippet;
