import React, { useState } from 'react';

const Explore = () => {
  const carsData = [
    {
      name: 'Model EVX',
      range: '350 km',
      price: '$35,000',
      details: 'The Model EVX offers excellent range and comfort. It features a 60 kWh battery, fast charging, and state-of-the-art safety systems.',
      imageUrl: 'src/assets/image1.png',
    },
    {
      name: 'Model Speedster',
      range: '420 km',
      price: '$45,000',
      details: 'Speedster is designed for performance lovers. With a powerful electric motor, it accelerates from 0 to 100 km/h in under 4 seconds.',
      imageUrl: 'src/assets/image2.png',
    },
    {
      name: 'Model Cruiser',
      range: '500 km',
      price: '$50,000',
      details: 'Cruiser is the ultimate long-range EV, perfect for extended trips with luxury interiors and autonomous driving features.',
      imageUrl: 'src/assets/image3.png',
    },
  ];

  const [modalIndex, setModalIndex] = useState(-1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sort, setSort] = useState('default');
  const [favorites, setFavorites] = useState([]);

  // Filter by search term:
  const filteredCars = carsData.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort filtered cars:
  const sortedCars = filteredCars.sort((a, b) => {
    if (sort === 'price-asc') {
      return parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, ''));
    }
    if (sort === 'price-desc') {
      return parseInt(b.price.replace(/\D/g, '')) - parseInt(a.price.replace(/\D/g, ''));
    }
    return 0; // no sorting
  });

  // Toggle favorite vehicle
  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((fav) => fav !== name) : [...prev, name]
    );
  };

  return (
    <div
      style={{
        padding: 40,
        backgroundColor: '#121212',
        color: 'white',
        minHeight: '100vh',
        width: '100vw',
        fontFamily: 'Arial, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      <h1>Explore Our Vehicles</h1>

      {/* Search and Sort Controls */}
      <div style={{ marginTop: 20, marginBottom: 30, maxWidth: 400 }}>
        <input
          type="search"
          placeholder="Search cars..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: 6,
            border: '1px solid #555',
            backgroundColor: '#222',
            color: 'white',
            fontSize: '1rem',
            boxSizing: 'border-box',
          }}
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            width: '100%',
            marginTop: 12,
            padding: '10px',
            borderRadius: 6,
            border: '1px solid #555',
            backgroundColor: '#222',
            color: 'white',
            fontSize: '1rem',
            boxSizing: 'border-box',
          }}
        >
          <option value="default">Sort by price</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Vehicle Cards */}
      <div
        style={{
          display: 'flex',
          gap: 30,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {sortedCars.length === 0 ? (
          <p style={{ marginTop: 20, fontSize: 18 }}>No cars match your search.</p>
        ) : (
          sortedCars.map((car, index) => {
            const isFavorite = favorites.includes(car.name);
            return (
              <div
                key={car.name}
                style={{
                  backgroundColor: '#333',
                  padding: 20,
                  borderRadius: 10,
                  flex: '1 1 280px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <img
                  src={car.imageUrl}
                  alt={car.name}
                  style={{ width: '100%', borderRadius: 8, marginBottom: 15, objectFit: 'cover', height: 160 }}
                />

                <h3 style={{ margin: '0 0 10px 0' }}>{car.name}</h3>
                <p style={{ margin: '5px 0' }}>
                  <strong>Range:</strong> {car.range}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong>Price:</strong> {car.price}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 15 }}>
                  <button
                    onClick={() => setModalIndex(index)}
                    style={{
                      backgroundColor: '#27e486',
                      border: 'none',
                      padding: '10px 15px',
                      borderRadius: 5,
                      cursor: 'pointer',
                      color: '#121212',
                      fontWeight: 'bold',
                      flexGrow: 1,
                      marginRight: 10,
                    }}
                    aria-label={`Learn more about ${car.name}`}
                  >
                    Learn More
                  </button>

                  <button
                    onClick={() => toggleFavorite(car.name)}
                    title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: isFavorite ? '#e63946' : '#aaa',
                      fontSize: 24,
                      padding: 0,
                      lineHeight: 1,
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    aria-pressed={isFavorite}
                  >
                    {isFavorite ? '❤️' : '🤍'}
                  </button>
                </div>

                {/* Modal */}
                {modalIndex === index && (
                  <div
                    onClick={() => setModalIndex(-1)}
                    style={{
                      position: 'fixed',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      zIndex: 1000,
                      cursor: 'pointer',
                    }}
                    aria-modal="true"
                    role="dialog"
                    aria-labelledby={`modal-title-${index}`}
                    aria-describedby={`modal-desc-${index}`}
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        backgroundColor: '#222',
                        padding: 30,
                        borderRadius: 10,
                        maxWidth: 500,
                        color: 'white',
                        cursor: 'default',
                        boxShadow: '0 0 15px #27e486',
                        textAlign: 'center',
                      }}
                    >
                      <h2 id={`modal-title-${index}`}>{car.name}</h2>
                      <p id={`modal-desc-${index}`}>{car.details}</p>
                      <button
                        onClick={() => setModalIndex(-1)}
                        style={{
                          marginTop: 20,
                          padding: '8px 16px',
                          backgroundColor: '#27e486',
                          border: 'none',
                          borderRadius: 6,
                          cursor: 'pointer',
                          color: '#121212',
                          fontWeight: 'bold',
                        }}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Explore;
