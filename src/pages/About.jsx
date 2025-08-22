import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-12 flex flex-col items-center">
      <div className="max-w-3xl text-center">
        <h1 className="font-display text-4xl md:text-3xl font-bold mb-6">
          About Us
        </h1>
        <p className="font-display text-lg md:text-xl text-muted-foreground leading-relaxed mb-4">
          We are a company dedicated to providing the best services to our
          customers. Our mission is to deliver high-quality solutions that
          empower businesses and individuals to achieve their goals.
        </p>
        <p className="font-display text-lg md:text-xl text-muted-foreground leading-relaxed mb-4">
          With a passionate team and a customer-first mindset, we focus on
          innovation, integrity, and excellence in everything we do.
        </p>
        <p className="font-display text-lg md:text-xl text-muted-foreground leading-relaxed">
          Thank you for trusting us on your journey — together, we build
          something amazing.
        </p>
      </div>
    </div>
  );
};

export default About;
