import React, { useEffect, useState } from 'react';
import axios from 'axios';
 
const staticTeamMembers = [
  { name: 'John Doe', role: 'President', contactEmail: 'john.doe@example.com', image: 'https://via.placeholder.com/150', order: 1 },
  { name: 'Jane Smith', role: 'Team Member', contactEmail: 'jane.smith@example.com', image: 'https://via.placeholder.com/150', order: 2 },
  { name: 'Mike Johnson', role: 'Team Member', contactEmail: 'mike.johnson@example.com', image: 'https://via.placeholder.com/150', order: 3 },
  { name: 'Emily Davis', role: 'Team Member', contactEmail: 'emily.davis@example.com', image: 'https://via.placeholder.com/150', order: 4 },
  { name: 'Robert Brown', role: 'Team Member', contactEmail: 'robert.brown@example.com', image: 'https://via.placeholder.com/150', order: 5 },
  { name: 'Linda Wilson', role: 'Team Member', contactEmail: 'linda.wilson@example.com', image: 'https://via.placeholder.com/150', order: 6 },
  { name: 'James Taylor', role: 'Team Member', contactEmail: 'james.taylor@example.com', image: 'https://via.placeholder.com/150', order: 7 },
];
 
const TeamStructure = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
 
  const API_URL =
    process.env.NODE_ENV === 'production'
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;
 
  useEffect(() => {
    axios
      .get(`${API_URL}/api/team-members?populate=*`, {
        timeout: 10000,
      })
      .then((response) => {
        console.log("API Response:", response.data);
 
        const membersData = response.data.data.map((member) => {
          const rawImageUrl = member.Image?.formats?.large?.url || member.Image?.formats?.medium?.url;
          const cleanedImageUrl = rawImageUrl
            ? rawImageUrl.replace(/\n/g, "").trim()
            : "https://via.placeholder.com/150";
 
          return {
            name: member.Name || "No Name",
            role: member.Role || "No Role",
            contactEmail: member.ContactEmail || null,
            image: cleanedImageUrl,
            order: member.Order || 999,
          };
        });
 
        const sortedMembers = membersData.sort((a, b) => a.order - b.order);
        setTeamMembers(sortedMembers);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching team members from Strapi:", error);
        setTeamMembers(staticTeamMembers);
        setLoading(false);
      });
  }, [API_URL]);
 
  if (loading) {
    return <div>Loading...</div>;
  }
 
  const firstMember = teamMembers[0];
  const remainingMembers = teamMembers.slice(1);
 
  return (
    <div className="team-container px-10-w pb-5-w center-items secondary-background">
      <section className="pt-10-h" id="our-team secondary-background"></section>
      <header className="header">
        <h1>Our Team</h1>
      </header>
 
      <main className="main-team-content center-items">
        <div className="team-box">
          {firstMember && (
            <div className="president team-member">
              <img src={firstMember.image} alt={firstMember.name} className="member-image" />
              <h3>{firstMember.name}</h3>
              <p>{firstMember.role}</p>
              {firstMember.contactEmail && (
                <p className="contact-email">
                  <a href={`mailto:${firstMember.contactEmail}`}>
                    {firstMember.contactEmail}
                  </a>
                </p>
              )}
            </div>
          )}
 
          <div className="members-row">
            {remainingMembers.map((member, index) => (
              <div key={index} className="team-member text-center">
                <img src={member.image} alt={member.name} className="member-image" />
                <h4>{member.name}</h4>
                <p>{member.role}</p>
                {member.contactEmail && (
                  <p className="contact-email">
                    <a href={`mailto:${member.contactEmail}`}>
                      {member.contactEmail}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
 
export default TeamStructure;