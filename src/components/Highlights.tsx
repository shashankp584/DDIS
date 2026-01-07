import React from 'react';
import Link from 'next/link';

const Highlights: React.FC = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold font-serif text-primary mb-4">Our Programs</h3>
            <p className="text-gray-700 mb-4">Explore our comprehensive academic and extracurricular programs.</p>
            <Link href="/academics" className="text-secondary font-bold hover:underline">Learn More</Link>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold font-serif text-primary mb-4">Admissions</h3>
            <p className="text-gray-700 mb-4">Join our community of learners and leaders. Apply now for admission.</p>
            <Link href="/admissions" className="text-secondary font-bold hover:underline">Apply Now</Link>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold font-serif text-primary mb-4">Virtual Tour</h3>
            <p className="text-gray-700 mb-4">Take a virtual tour of our campus and facilities from the comfort of your home.</p>
            <a href="#" className="text-secondary font-bold hover:underline">Start Tour</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
