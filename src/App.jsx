// src/App.jsx
import React from 'react';
import './App.css';
import Card from './Components/Card';

const App = () => {
  const cards = [
    {
      title: 'Novels',
      description: 'I love reading novels that transport me to different worlds, spark imagination and offer new perspectives on life and people.',
      image: 'https://imgs.search.brave.com/gMJem43XY-GdX7lHfXriO3JRrNhtuWCv56cPjh59R_4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvMzg2/MDQ4MS9wZXhlbHMt/cGhvdG8tMzg2MDQ4/MS5qcGVnP2F1dG89/Y29tcHJlc3MmY3M9/dGlueXNyZ2ImZHBy/PTEmdz01MDA',
      features: ['Fiction', 'Storytelling'],
    },
    {
      title: 'Sports',
      description: 'I enjoy staying active through sports like football and tennis, which help me build teamwork, discipline and resilience.',
      image: 'https://imgs.search.brave.com/n93WPmH6wdDafKuUC2N0iSGUeQxO2_8r2YcVtQx1X5I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzc4LzQyLzc2/LzM2MF9GXzI3ODQy/NzY4M196ZVM5aWhQ/QU82MVFoSHFkVTFm/T2FQazJVQ2xmZ1Bj/Vy5qcGc',
      features: ['Football', 'Tennis'],
    },
    {
      title: 'Coding',
      description: 'I love trying new tech and creative coding projects, exploring new languages and frameworks, building things that challenge my curiosity and skills.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80',
      features: ['Experimentation', 'Curiosity'],
    },
  ];

  return (
    <div className="app">
      <header>
        <h1>Iyad A.R</h1>
        <p className="subtitle">Full-Stack Web Developer</p>
        <p className="summary">
          Passionate about building innovative, user-focused applications.<br />
          Skilled in React, Node.js and modern web technologies.
        </p>
      </header>
      <main>
        <div className="cards-container">
          {cards.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
