import React, { useState } from 'react';
import RentalCard from '../components/RentalCard.jsx';

const rentalsData = [
  { type: 'Car', name: 'Honda City', location: 'Hyderabad', rent: 15000 },
  { type: 'Home', name: 'Villa Banjara Hills', location: 'Hyderabad', rent: 40000 },
  { type: 'PG', name: 'PG near MG Road', location: 'Bangalore', rent: 7000 },
  { type: 'Car', name: 'Swift Dzire', location: 'Mumbai', rent: 12000 },
  { type: 'Home', name: 'Mammu Appartments', location: 'Anantapur', rent: 18000 },
  { type: 'Home', name: 'Apartment Koramangala', location: 'Bangalore', rent: 25000 }
];

const Rentals = () => {
  const [searchLocation, setSearchLocation] = useState('');
  const [maxRent, setMaxRent] = useState('');

  const filteredRentals = rentalsData.filter(rental => {
    const matchesLocation = rental.location.toLowerCase().includes(searchLocation.toLowerCase());
    const matchesRent = maxRent === '' || rental.rent <= parseInt(maxRent);
    return matchesLocation && matchesRent;
  });

  return (
    <section id="rentals" style={{ padding: '20px' }}>
      <h2>Available Rentals</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search Location"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', borderRadius: '5px' }}
        />
        <input
          type="number"
          placeholder="Max Rent"
          value={maxRent}
          onChange={(e) => setMaxRent(e.target.value)}
          style={{ padding: '8px', borderRadius: '5px' }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredRentals.length > 0 ? (
          filteredRentals.map((rental, index) => (
            <RentalCard
              key={index}
              type={rental.type}
              name={rental.name}
              location={rental.location}
              rent={rental.rent}
            />
          ))
        ) : (
          <p>No rentals found.</p>
        )}
      </div>
    </section>
  );
};

export default Rentals;
