import React from 'react';

const Card = ({ title, description, image, features }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        {features && features.length > 0 && (
          <ul className="card-features">
            {features.slice(0, 2).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Card;
