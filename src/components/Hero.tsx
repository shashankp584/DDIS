import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-cover bg-center h-[600px] text-white" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1932&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-5xl font-bold font-serif mb-4">Welcome to DDIS</h1>
        <p className="text-xl mb-8">Your journey to excellence starts here.</p>
        <div className="space-x-4">
          <Button variant="primary">Enroll Now</Button>
          <Button variant="secondary">Take Virtual Tour</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
