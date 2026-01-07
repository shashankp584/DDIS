import React from 'react';
import Link from 'next/link';

const ProgramsOverview: React.FC = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-primary">Our Programs</h2>
          <p className="text-gray-700 mt-2">A glimpse into our diverse academic and extracurricular offerings.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold font-serif text-primary mb-2">Academics</h3>
            <p className="text-gray-700">A rigorous curriculum aligned with the CBSE board, fostering intellectual growth.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold font-serif text-primary mb-2">Sports & Games</h3>
            <p className="text-gray-700">Promoting physical fitness, teamwork, and sportsmanship.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold font-serif text-primary mb-2">Clubs & Activities</h3>
            <p className="text-gray-700">A wide range of clubs to explore interests and develop new skills.</p>
          </div>
        </div>
        <div className="text-center mt-12">
          <Link href="/academics" className="bg-secondary text-primary px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsOverview;
