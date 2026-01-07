import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-primary">What Our Parents Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 italic">"An English Medium Co - Educational School. The members of these organisations include some of the premier schools in the country."</p>
            <p className="text-right font-bold text-primary mt-4">- Himanshu, Class-9th</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 italic">"An English Medium Co - Educational School. The members of these organisations include some of the premier schools in the country."</p>
            <p className="text-right font-bold text-primary mt-4">- Aradya, Class-7th</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 italic">"An English Medium Co - Educational School. The members of these organisations include some of the premier schools in the country."</p>
            <p className="text-right font-bold text-primary mt-4">- Ankit, Class-8th</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
