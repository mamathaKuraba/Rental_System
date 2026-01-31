import React from 'react';

const RentalCard = ({ type, name, location, rent }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '15px',
    margin: '10px',
    backgroundColor: '#fff',
    width: '250px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  const titleStyle = { color: '#ee0979' };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>{name}</h3>
      <p>Type: {type}</p>
      <p>Location: {location}</p>
      <p>Rent: ₹{rent}/month</p>
    </div>
  );
};

export default RentalCard;
