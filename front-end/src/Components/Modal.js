import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Sponsors = () => {
  const [sponsors, setSponsors] = useState([]);
  const [clickedImageIndex, setClickedImageIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL =
    process.env.NODE_ENV === 'production'
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/sponsors?populate=*`, {
        timeout: 10000,
      })
      .then((response) => {
        console.log("API Response:", response.data); // Log full response for debugging

        const sponsorsData = response.data.data.map((sponsor) => ({
          tier: sponsor.attributes.tier,
          name: sponsor.attributes.name,
          image: sponsor.attributes.image.data.attributes.url,
          altText: sponsor.attributes.altText,
          description: sponsor.attributes.description,
        }));

        setSponsors(sponsorsData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching sponsors:", error);
        setLoading(false);
      });
  }, [API_URL]);

  const handleClick = (index) => {
    setClickedImageIndex(index === clickedImageIndex ? null : index);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const groupedSponsors = sponsors.reduce((acc, sponsor) => {
    const { tier } = sponsor;
    if (!acc[tier]) {
      acc[tier] = [];
    }
    acc[tier].push(sponsor);
    return acc;
  }, {});

  const sponsorTiers = ['Gold', 'Silver', 'Bronze'];

  return (
    <div className="sponsors-page">
      <h1 className="text-center">Our Sponsors</h1>
      {sponsorTiers.map((tier, tierIndex) => (
        <div key={tierIndex} className="sponsor-section">
          <h2 className="sponsor-tier">{tier} Sponsors</h2>
          <div className="sponsor-images">
            {groupedSponsors[tier] && groupedSponsors[tier].length > 0 ? (
              groupedSponsors[tier].map((sponsor, sponsorIndex) => (
                <div key={sponsorIndex} className="sponsor-card" style={{ position: 'relative' }}>
                  <img
                    src={sponsor.image}
                    alt={sponsor.altText}
                    onClick={() => handleClick(`${tierIndex}-${sponsorIndex}`)}
                    style={{ cursor: 'pointer' }}
                  />
                  {clickedImageIndex === `${tierIndex}-${sponsorIndex}` && (
                    <div className="sponsor-clicked-description">
                      <p>{sponsor.description}</p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No sponsors available for this tier.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sponsors;