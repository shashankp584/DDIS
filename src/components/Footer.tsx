import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
        <div>
          <h3 className="text-xl font-bold font-serif mb-4">About DDIS</h3>
          <p className="text-gray-300">
            Senior Secondary School Aff. to CBSE Board, New-Delhi (Aff. No. -3530724). The members of these organisations include some of the premier schools in the country.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold font-serif mb-4">Our Links</h3>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-secondary">About Us</Link></li>
            <li><Link href="/admissions" className="hover:text-secondary">Admission</Link></li>
            <li><Link href="/academics" className="hover:text-secondary">Academics</Link></li>
            <li><Link href="/contact" className="hover:text-secondary">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold font-serif mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="https://www.doondefencecareer.com/ddis-online-registration.html" target="_blank" rel="noopener noreferrer" className="hover:text-secondary">Apply Online</a></li>
            <li><Link href="/gallery" className="hover:text-secondary">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-secondary">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold font-serif mb-4">Get in Touch</h3>
          <address className="not-italic text-gray-300">
            <p>Mangluwala, Near Nalapani Dehradun, Uttarakhand 248008, India</p>
            <p className="mt-2">ddisschool18@gmail.com</p>
            <p className="mt-2">+91-9557681666</p>
          </address>
        </div>
      </div>
      <div className="text-center mt-8 pt-8 border-t border-gray-700">
        <p>&copy; {new Date().getFullYear()} Doon Defence International School Dehradun. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
