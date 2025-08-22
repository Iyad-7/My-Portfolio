// src/App.jsx
import React from 'react';
import './App.css';
import Card from './Components/Card';

const App = () => {
  const cards = [
    {
      title: 'Gaming',
      description: 'I’m into competitive multiplayer gaming and open-world exploration mixing intense battles with the freedom to roam and discover',
      image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.ELDxiJYCJPodCP1qoO2qVgHaEo%3Fpid%3DApi&f=1&ipt=a557a6b2cbc9dc617bb376ea00611b03f0fe2cb2e2614781f9b04284e114d541&ipo=images/',
      features: [
        'Competitive multiplayer',
        'Open world exploration'
      ]
    },
    {
      title: 'Sports',
      description: 'I’m passionate about badminton and football, combining speed, skill, and teamwork to stay active and competitive',
      image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.9vVLFMq_7sHxKJqDBWHzSwHaEo%3Fpid%3DApi&f=1&ipt=9d41977c01cd411b31a1a6393b1af0e013747ea42a6455cb8c7e002ca70fb5e8&ipo=images',
      features: [
        'Badminton',
        'Football'
      ]
    },
    {
      title: 'Coding',
      description: 'I enjoy coding through problem-solving and creative projects—blending logic and imagination to build and explore new ideas',
      image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.wuFh3Adc06v2mrktgwDw3gHaE5%3Fpid%3DApi&f=1&ipt=fa9c7ad6b2cfb4dd33526e91a43aa3bdf0c6cc1122b84545a805533d3129c435&ipo=images',
      features: [
        'Problem solving',
        'Creative coding'
      ]
    }
  ];

  return (
    <div className="app">
      <header>
        <h1>Iyad A.R</h1>
<p> CS student passionate about full-stack web development, building innovative and user-focused applications</p>
  </header>
      <div className="cards-container">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </div>
  );
};

export default App;
