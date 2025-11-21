import React, { useEffect, useState } from "react";
import axios from "axios";
import "./sponsor-styling.css";

// Simplified Sponsor Card Component
export function Sponsor({ name, logo, onClick }) {
  return (
    <div className="sponsor-card" onClick={onClick}>
      <img src={logo} alt={name} className="sponsor-logo" />
    </div>
  );
}

// Sponsor Category Component
function SponsorCategory({ title, sponsors, tier, selectedSponsor, onSponsorSelect }) {
  return (
    <div className="sponsor-category">
      <h2 className={`tier-heading ${tier}`}>{title}</h2>
      <div className="sponsor-list">
        {sponsors.map((sponsor) => (
          <Sponsor
            key={sponsor.id}
            name={sponsor.name}
            logo={sponsor.logo}
            onClick={() => onSponsorSelect(sponsor.id, tier)}
          />
        ))}
      </div>
      {selectedSponsor?.tier === tier && (
        <div className="sponsor-info-box">
          <button className="close-btn" onClick={() => onSponsorSelect(null, null)}>
            ×
          </button>
          <h3>{selectedSponsor.name}</h3>
          <p>{selectedSponsor.description}</p>
        </div>
      )}
    </div>
  );
}

// Sponsors Page Component
function Sponsors() {
  const [goldSponsors, setGoldSponsors] = useState([]);
  const [silverSponsors, setSilverSponsors] = useState([]);
  const [bronzeSponsors, setBronzeSponsors] = useState([]);
  const [selectedSponsor, setSelectedSponsor] = useState(null);

  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/sponsors?populate=*`)
      .then((response) => {
        const responseData = response.data?.data;
        if (!responseData) return;

        const categorizeSponsors = (sponsors) => {
          const gold = [];
          const silver = [];
          const bronze = [];

          sponsors.forEach((item, index) => {
            const attributes = item.attributes || item;
            const tier = attributes.tier?.trim().toLowerCase() || "uncategorized";

            const sponsorData = {
              id: item.id || index + 1,
              name: attributes.name || "Unnamed Sponsor",
              logo: attributes.logo?.url 
                ? `${attributes.logo.url}` 
                : "https://via.placeholder.com/150",
              description:
                attributes.description?.[0]?.children?.map((child) => child.text).join(" ") ||
                "No description available.",
            };

            if (tier === "gold") gold.push(sponsorData);
            else if (tier === "silver") silver.push(sponsorData);
            else if (tier === "bronze") bronze.push(sponsorData);
          });

          return { gold, silver, bronze };
        };

        const { gold, silver, bronze } = categorizeSponsors(responseData);
        setGoldSponsors(gold);
        setSilverSponsors(silver);
        setBronzeSponsors(bronze);
      })
      .catch((error) => console.error("Error fetching sponsors:", error));
  }, [API_URL]);

  const handleSponsorSelect = (sponsorId, tier) => {
    if (!sponsorId || selectedSponsor?.id === sponsorId) {
      setSelectedSponsor(null);
      return;
    }

    const allSponsors = [...goldSponsors, ...silverSponsors, ...bronzeSponsors];
    const selected = allSponsors.find(sponsor => 
      sponsor.id === sponsorId && tier === getTier(sponsor)
    );
    
    setSelectedSponsor(selected ? { ...selected, tier } : null);
  };

  const getTier = (sponsor) => {
    if (goldSponsors.some(s => s.id === sponsor.id)) return 'gold';
    if (silverSponsors.some(s => s.id === sponsor.id)) return 'silver';
    if (bronzeSponsors.some(s => s.id === sponsor.id)) return 'bronze';
    return '';
  };

  return (
    <div className="sponsors-page">
      <header className="sponsor-header">
        <h1>Our Sponsors</h1>
      </header>

      <div className="button-container">
        <a
          href="https://forms.gle/4XiYABCNCFC5PYDt8"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="sponsor-button">Become a Sponsor!</button>
        </a>
      </div>

      {goldSponsors.length > 0 && (
        <SponsorCategory
          title="Gold Sponsors"
          sponsors={goldSponsors}
          tier="gold"
          selectedSponsor={selectedSponsor}
          onSponsorSelect={handleSponsorSelect}
        />
      )}

      {silverSponsors.length > 0 && (
        <SponsorCategory
          title="Silver Sponsors"
          sponsors={silverSponsors}
          tier="silver"
          selectedSponsor={selectedSponsor}
          onSponsorSelect={handleSponsorSelect}
        />
      )}

      {bronzeSponsors.length > 0 && (
        <SponsorCategory
          title="Bronze Sponsors"
          sponsors={bronzeSponsors}
          tier="bronze"
          selectedSponsor={selectedSponsor}
          onSponsorSelect={handleSponsorSelect}
        />
      )}
    </div>
  );
}

export default Sponsors;