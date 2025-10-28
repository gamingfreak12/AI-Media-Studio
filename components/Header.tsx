
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400">
        AI Media Studio
      </h1>
      <p className="text-gray-400 mt-2 text-lg">Your all-in-one generative media toolkit.</p>
    </header>
  );
};

export default Header;
